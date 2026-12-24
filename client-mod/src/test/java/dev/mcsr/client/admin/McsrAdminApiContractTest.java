package dev.mcsr.client.admin;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

public final class McsrAdminApiContractTest {
    private static final String TOKEN = "mcsr-local-admin-test-token-0123456789";
    private static final int REQUEST_COUNT = 12;

    private McsrAdminApiContractTest() {}

    public static void main(String[] args) throws Exception {
        try (ServerSocket server = new ServerSocket(0, REQUEST_COUNT, InetAddress.getLoopbackAddress())) {
            server.setSoTimeout(8_000);
            ExecutorService executor = Executors.newSingleThreadExecutor();
            try {
                Future<List<CapturedRequest>> captured = executor.submit(() -> collectRequests(server));
                String endpoint = "http://127.0.0.1:" + server.getLocalPort();
                String[] commands = {
                        "status", "protocols", "players", "audit 9", "audit 500", "save",
                        "kick Steve griefing the spawn", "ban Steve", "unban Alex",
                        "maintenance on", "maintenance off", "motd Weekend lobby"
                };
                for (String command : commands) {
                    String response = McsrAdminApi.execute(endpoint, TOKEN, command);
                    check(response.contains("\"ok\":true"), "command returned an unexpected response: " + command);
                }

                List<CapturedRequest> requests = captured.get(8, TimeUnit.SECONDS);
                check(requests.size() == REQUEST_COUNT, "all supported API commands must make one request");
                verifyGet(requests.get(0), "/admin/v1/status");
                verifyGet(requests.get(1), "/admin/v1/protocols");
                verifyGet(requests.get(2), "/admin/v1/players");
                verifyGet(requests.get(3), "/admin/v1/audit?limit=9");
                verifyGet(requests.get(4), "/admin/v1/audit?limit=500");
                verifyCommand(requests.get(5), "save");
                verifyCommand(requests.get(6), "kick", "username", "Steve");
                JsonObject kick = body(requests.get(6));
                check("griefing the spawn".equals(kick.get("reason").getAsString()), "kick reason must preserve spaces");
                verifyCommand(requests.get(7), "ban", "username", "Steve");
                verifyCommand(requests.get(8), "unban", "username", "Alex");
                verifyCommand(requests.get(9), "maintenance", "enabled", true);
                verifyCommand(requests.get(10), "maintenance", "enabled", false);
                verifyCommand(requests.get(11), "motd", "text", "Weekend lobby");

                expectFailure(() -> McsrAdminApi.execute(endpoint, " ", "status"), "bearer token");
                expectFailure(() -> McsrAdminApi.execute("http://example.com", TOKEN, "status"), "HTTPS");
                expectFailure(() -> McsrAdminApi.execute(endpoint, TOKEN, "audit 0"), "Audit limit");
                expectFailure(() -> McsrAdminApi.execute(endpoint, TOKEN, "audit 501"), "Audit limit");
                expectFailure(() -> McsrAdminApi.execute(endpoint, TOKEN, "teleport Steve"), "Commands:");
            } finally {
                executor.shutdownNow();
            }
        }
        System.out.println("MCSR admin API contract: 12 commands and 5 validation cases passed.");
    }

    private static List<CapturedRequest> collectRequests(ServerSocket server) throws IOException {
        List<CapturedRequest> requests = new ArrayList<>();
        for (int index = 0; index < REQUEST_COUNT; index++) {
            try (Socket socket = server.accept()) {
                socket.setSoTimeout(5_000);
                CapturedRequest request = readRequest(socket.getInputStream());
                requests.add(request);
                byte[] response = "{\"ok\":true}".getBytes(StandardCharsets.UTF_8);
                OutputStream output = socket.getOutputStream();
                output.write(("HTTP/1.1 200 OK\r\n" +
                        "Content-Type: application/json\r\n" +
                        "Content-Length: " + response.length + "\r\n" +
                        "Connection: close\r\n\r\n").getBytes(StandardCharsets.ISO_8859_1));
                output.write(response);
                output.flush();
            }
        }
        return requests;
    }

    private static CapturedRequest readRequest(InputStream input) throws IOException {
        ByteArrayOutputStream headers = new ByteArrayOutputStream();
        int matched = 0;
        while (matched < 4) {
            int value = input.read();
            if (value < 0) throw new IOException("client closed before completing HTTP headers");
            headers.write(value);
            matched = switch (matched) {
                case 0 -> value == '\r' ? 1 : 0;
                case 1 -> value == '\n' ? 2 : value == '\r' ? 1 : 0;
                case 2 -> value == '\r' ? 3 : 0;
                default -> value == '\n' ? 4 : 0;
            };
        }
        String[] lines = headers.toString(StandardCharsets.ISO_8859_1).split("\r\n");
        String[] requestLine = lines[0].split(" ", 3);
        if (requestLine.length < 2) throw new IOException("invalid HTTP request line");
        int contentLength = 0;
        String authorization = "";
        for (int index = 1; index < lines.length; index++) {
            int colon = lines[index].indexOf(':');
            if (colon < 0) continue;
            String key = lines[index].substring(0, colon).trim().toLowerCase(Locale.ROOT);
            String value = lines[index].substring(colon + 1).trim();
            if (key.equals("content-length")) contentLength = Integer.parseInt(value);
            if (key.equals("authorization")) authorization = value;
        }
        byte[] body = input.readNBytes(contentLength);
        if (body.length != contentLength) throw new IOException("truncated HTTP request body");
        return new CapturedRequest(requestLine[0], requestLine[1], authorization,
                new String(body, StandardCharsets.UTF_8));
    }

    private static void verifyGet(CapturedRequest request, String path) {
        check("GET".equals(request.method()), "expected GET for " + path);
        check(path.equals(request.path()), "unexpected GET path " + request.path());
        check(request.body().isEmpty(), "GET requests must not send a body");
        verifyToken(request);
    }

    private static void verifyCommand(CapturedRequest request, String type) {
        verifyCommandBase(request, type);
    }

    private static void verifyCommand(CapturedRequest request, String type, String key, String value) {
        verifyCommandBase(request, type);
        check(value.equals(body(request).get(key).getAsString()), "unexpected " + key + " for " + type);
    }

    private static void verifyCommand(CapturedRequest request, String type, String key, boolean value) {
        verifyCommandBase(request, type);
        check(value == body(request).get(key).getAsBoolean(), "unexpected " + key + " for " + type);
    }

    private static void verifyCommandBase(CapturedRequest request, String type) {
        check("POST".equals(request.method()), "expected POST for " + type);
        check("/admin/v1/commands".equals(request.path()), "unexpected command path " + request.path());
        check(type.equals(body(request).get("type").getAsString()), "unexpected command type " + type);
        verifyToken(request);
    }

    private static JsonObject body(CapturedRequest request) {
        return JsonParser.parseString(request.body()).getAsJsonObject();
    }

    private static void verifyToken(CapturedRequest request) {
        check(("Bearer " + TOKEN).equals(request.authorization()), "admin bearer token was not forwarded");
    }

    private static void expectFailure(ThrowingAction action, String messagePart) throws Exception {
        try {
            action.run();
        } catch (Exception exception) {
            check(exception.getMessage() != null && exception.getMessage().contains(messagePart),
                    "unexpected validation error: " + exception.getMessage());
            return;
        }
        throw new AssertionError("expected validation failure containing: " + messagePart);
    }

    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    private record CapturedRequest(String method, String path, String authorization, String body) {}

    @FunctionalInterface
    private interface ThrowingAction {
        void run() throws Exception;
    }
}
