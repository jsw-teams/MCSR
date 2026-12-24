package dev.mcsr.client;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.loader.api.FabricLoader;
import dev.mcsr.client.tunnel.LocalTcpWebSocketBridge;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;

public final class McsrClientMod implements ClientModInitializer {
    private static final Path CONFIG_PATH = FabricLoader.getInstance().getConfigDir().resolve("mcsr-client.json");
    private static volatile Config config;

    @Override
    public void onInitializeClient() {
        try {
            config = loadConfig();
            System.out.println("[MCSR] WebSocket bridge configured for " + config.hostAlias());
        } catch (Exception exception) {
            System.err.println("[MCSR] Cannot load config " + CONFIG_PATH + ": " + exception.getMessage());
        }
    }

    public static String routeAddress(String address) {
        Config current = config;
        if (current == null || !current.hostAlias().equals(address.toLowerCase(Locale.ROOT))) return address;
        try {
            LocalTcpWebSocketBridge.ensureListening(current.webSocketUrl());
            return "127.0.0.1";
        } catch (IOException exception) {
            System.err.println("[MCSR] Local bridge could not start: " + exception.getMessage());
            return address;
        }
    }

    public static int routePort(String address, int originalPort) {
        Config current = config;
        if (current == null || !current.hostAlias().equals(address.toLowerCase(Locale.ROOT))) return originalPort;
        try {
            LocalTcpWebSocketBridge.ensureListening(current.webSocketUrl());
            return LocalTcpWebSocketBridge.boundPort();
        } catch (IOException exception) {
            System.err.println("[MCSR] Local bridge could not start: " + exception.getMessage());
            return originalPort;
        }
    }

    public static String adminApiUrl() {
        Config current = config;
        return current == null ? "http://127.0.0.1:8787" : current.adminApiUrl();
    }

    private static Config loadConfig() throws IOException {
        if (Files.notExists(CONFIG_PATH)) {
            Files.createDirectories(CONFIG_PATH.getParent());
            Files.writeString(CONFIG_PATH, "{\n" +
                    "  \"hostAlias\": \"mcsr.local\",\n" +
                    "  \"webSocketUrl\": \"ws://127.0.0.1:8787/ws/research\",\n" +
                    "  \"adminApiUrl\": \"http://127.0.0.1:8787\"\n" +
                    "}\n");
        }
        JsonObject json = JsonParser.parseString(Files.readString(CONFIG_PATH)).getAsJsonObject();
        String alias = json.get("hostAlias").getAsString().trim().toLowerCase(Locale.ROOT);
        String url = json.get("webSocketUrl").getAsString().trim();
        String adminApiUrl = json.has("adminApiUrl") ? json.get("adminApiUrl").getAsString().trim() : "http://127.0.0.1:8787";
        if (alias.isEmpty() || alias.contains(":")) throw new IOException("hostAlias must be a hostname without a port");
        if (!(url.startsWith("ws://") || url.startsWith("wss://"))) {
            throw new IOException("webSocketUrl must use ws:// or wss://");
        }
        return new Config(alias, url, adminApiUrl);
    }

    private record Config(String hostAlias, String webSocketUrl, String adminApiUrl) {}
}
