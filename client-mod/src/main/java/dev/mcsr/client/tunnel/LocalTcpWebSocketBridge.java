package dev.mcsr.client.tunnel;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.ByteArrayOutputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.WebSocket;
import java.nio.ByteBuffer;
import java.time.Duration;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionException;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public final class LocalTcpWebSocketBridge {
    private static final int MAX_BATCH_BYTES = 16 * 1024;
    private static final long MAX_BATCH_DELAY_MS = 2;
    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    private static ServerSocket listener;
    private static String endpoint;

    private LocalTcpWebSocketBridge() {}

    public static synchronized void ensureListening(String webSocketUrl) throws IOException {
        if (listener != null && !listener.isClosed()) {
            if (!webSocketUrl.equals(endpoint)) {
                throw new IOException("bridge already uses a different endpoint; restart Minecraft after changing config");
            }
            return;
        }
        ServerSocket next = new ServerSocket();
        next.setReuseAddress(false);
        next.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), 0), 32);
        listener = next;
        endpoint = webSocketUrl;
        Thread acceptor = new Thread(() -> acceptLoop(next, webSocketUrl), "mcsr-local-accept");
        acceptor.setDaemon(true);
        acceptor.start();
    }

    public static synchronized int boundPort() throws IOException {
        if (listener == null || listener.isClosed()) throw new IOException("listener is not active");
        return listener.getLocalPort();
    }

    private static void acceptLoop(ServerSocket server, String webSocketUrl) {
        while (!server.isClosed()) {
            try {
                Socket client = server.accept();
                client.setTcpNoDelay(true);
                Thread relay = new Thread(() -> relay(client, webSocketUrl), "mcsr-local-relay");
                relay.setDaemon(true);
                relay.start();
            } catch (IOException exception) {
                if (!server.isClosed()) System.err.println("[MCSR] Local accept failed: " + exception.getMessage());
                return;
            }
        }
    }

    private static void relay(Socket client, String webSocketUrl) {
        BridgeListener listener = new BridgeListener(client);
        WebSocket webSocket = null;
        OutboundBatch batch = null;
        try (client) {
            webSocket = HTTP.newWebSocketBuilder()
                    .connectTimeout(Duration.ofSeconds(10))
                    .buildAsync(URI.create(webSocketUrl), listener)
                    .join();
            listener.bind(webSocket);
            batch = new OutboundBatch(webSocket);
            InputStream input = client.getInputStream();
            byte[] buffer = new byte[16 * 1024];
            int read;
            while ((read = input.read(buffer)) >= 0) {
                if (read == 0) continue;
                byte[] bytes = java.util.Arrays.copyOf(buffer, read);
                batch.offer(bytes);
            }
        } catch (CompletionException | IOException exception) {
            System.err.println("[MCSR] Relay closed: " + exception.getMessage());
        } finally {
            if (batch != null) batch.close();
            if (webSocket != null) {
                webSocket.sendClose(WebSocket.NORMAL_CLOSURE, "TCP closed")
                        .exceptionally(ignored -> null);
            }
        }
    }

    /** Coalesces adjacent TCP reads into binary WS messages with a 2 ms hold cap. */
    private static final class OutboundBatch implements AutoCloseable {
        private final WebSocket webSocket;
        private final Object lock = new Object();
        private final ByteArrayOutputStream pending = new ByteArrayOutputStream();
        private final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor(runnable -> {
            Thread thread = new Thread(runnable, "mcsr-ws-batch");
            thread.setDaemon(true);
            return thread;
        });
        private ScheduledFuture<?> scheduled;
        private long inputBytes;
        private long sentMessages;

        private OutboundBatch(WebSocket webSocket) {
            this.webSocket = webSocket;
        }

        private void offer(byte[] bytes) {
            synchronized (lock) {
                inputBytes += bytes.length;
                if (pending.size() + bytes.length >= MAX_BATCH_BYTES) sendPending();
                if (bytes.length >= MAX_BATCH_BYTES) {
                    send(bytes);
                    return;
                }
                pending.write(bytes, 0, bytes.length);
                if (scheduled == null) {
                    scheduled = timer.schedule(() -> {
                        synchronized (lock) {
                            sendPending();
                        }
                    }, MAX_BATCH_DELAY_MS, TimeUnit.MILLISECONDS);
                }
            }
        }

        private void flush() {
            synchronized (lock) {
                sendPending();
            }
        }

        private void sendPending() {
            if (scheduled != null) {
                scheduled.cancel(false);
                scheduled = null;
            }
            if (pending.size() == 0) return;
            send(pending.toByteArray());
            pending.reset();
        }

        private void send(byte[] bytes) {
            webSocket.sendBinary(ByteBuffer.wrap(bytes), true).join();
            sentMessages++;
        }

        @Override
        public void close() {
            try {
                flush();
            } catch (RuntimeException ignored) {
                // The peer may already have closed the WebSocket.
            } finally {
                timer.shutdownNow();
                synchronized (lock) {
                    if (inputBytes > 0) {
                        System.out.println("[MCSR] WS batching: " + inputBytes + " TCP bytes in " + sentMessages
                                + " messages (2 ms cap)");
                    }
                }
            }
        }
    }

    private static final class BridgeListener implements WebSocket.Listener {
        private final Socket client;
        private final Object writeLock = new Object();
        private volatile OutputStream output;
        private volatile WebSocket webSocket;

        private BridgeListener(Socket client) {
            this.client = client;
        }

        private void bind(WebSocket webSocket) {
            this.webSocket = webSocket;
        }

        @Override
        public void onOpen(WebSocket webSocket) {
            bind(webSocket);
            webSocket.request(1);
        }

        @Override
        public CompletableFuture<?> onBinary(WebSocket webSocket, ByteBuffer data, boolean last) {
            try {
                byte[] bytes = new byte[data.remaining()];
                data.get(bytes);
                synchronized (writeLock) {
                    if (output == null) output = client.getOutputStream();
                    output.write(bytes);
                    output.flush();
                }
            } catch (IOException exception) {
                try { client.close(); } catch (IOException ignored) {}
            }
            webSocket.request(1);
            return CompletableFuture.completedFuture(null);
        }

        @Override
        public CompletableFuture<?> onClose(WebSocket webSocket, int statusCode, String reason) {
            try { client.close(); } catch (IOException ignored) {}
            return CompletableFuture.completedFuture(null);
        }

        @Override
        public void onError(WebSocket webSocket, Throwable error) {
            System.err.println("[MCSR] WebSocket error: " + error.getMessage());
            try { client.close(); } catch (IOException ignored) {}
        }
    }
}
