package dev.mcsr.client.admin;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Locale;

public final class McsrAdminApi {
    private static final Gson JSON = new Gson();
    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(8))
            .build();

    private McsrAdminApi() {}

    public static String execute(String endpoint, String token, String command) throws Exception {
        if (token == null || token.isBlank()) throw new IllegalArgumentException("Enter the admin bearer token.");
        String base = normalizeEndpoint(endpoint);
        Request request = buildRequest(command);
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(base + request.path()))
                .timeout(Duration.ofSeconds(12))
                .header("Authorization", "Bearer " + token.trim())
                .header("Accept", "application/json");
        if (request.body() != null) {
            builder.header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(JSON.toJson(request.body())));
        } else {
            builder.GET();
        }
        HttpResponse<String> response = HTTP.send(builder.build(), HttpResponse.BodyHandlers.ofString());
        JsonObject json;
        try { json = JsonParser.parseString(response.body()).getAsJsonObject(); }
        catch (RuntimeException exception) { throw new IllegalStateException("Admin API returned a non-JSON response."); }
        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            throw new IllegalStateException(json.has("error") ? json.get("error").getAsString() : "HTTP " + response.statusCode());
        }
        return JSON.toJson(json);
    }

    private static String normalizeEndpoint(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Enter the admin API origin.");
        String base = value.trim().replaceAll("/+$", "");
        URI uri = URI.create(base);
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase(Locale.ROOT);
        boolean loopback = "127.0.0.1".equalsIgnoreCase(uri.getHost()) || "localhost".equalsIgnoreCase(uri.getHost());
        if (!"https".equals(scheme) && !("http".equals(scheme) && loopback)) {
            throw new IllegalArgumentException("Use HTTPS for remote administration; HTTP is allowed only on loopback.");
        }
        if (uri.getRawQuery() != null || uri.getRawFragment() != null || uri.getUserInfo() != null) {
            throw new IllegalArgumentException("Admin endpoint must be an origin without credentials, query, or fragment.");
        }
        if (uri.getRawPath() != null && !uri.getRawPath().isEmpty() && !"/".equals(uri.getRawPath())) {
            throw new IllegalArgumentException("Admin endpoint must be an origin without a path.");
        }
        return base;
    }

    private static Request buildRequest(String line) {
        String raw = line == null ? "" : line.trim();
        if (raw.isEmpty()) throw new IllegalArgumentException("Enter a command.");
        String[] parts = raw.split("\\s+");
        String command = parts[0].toLowerCase(Locale.ROOT);
        if (parts.length == 1 && (command.equals("status") || command.equals("protocols") || command.equals("players"))) {
            return new Request("/admin/v1/" + command, null);
        }
        if (command.equals("audit") && parts.length <= 2) {
            String limit = parts.length == 2 ? parts[1] : "100";
            if (!limit.matches("[0-9]{1,3}")) throw new IllegalArgumentException("Audit limit must be a number from 1 to 500.");
            int parsedLimit = Integer.parseInt(limit);
            if (parsedLimit < 1 || parsedLimit > 500) {
                throw new IllegalArgumentException("Audit limit must be a number from 1 to 500.");
            }
            return new Request("/admin/v1/audit?limit=" + limit, null);
        }

        JsonObject body = new JsonObject();
        if (command.equals("save") && parts.length == 1) {
            body.addProperty("type", "save");
        } else if (command.equals("kick") && parts.length >= 2) {
            body.addProperty("type", "kick");
            body.addProperty("username", parts[1]);
            if (parts.length > 2) body.addProperty("reason", raw.substring(raw.indexOf(parts[2])));
        } else if ((command.equals("ban") || command.equals("unban")) && parts.length == 2) {
            body.addProperty("type", command);
            body.addProperty("username", parts[1]);
        } else if (command.equals("maintenance") && parts.length == 2 && (parts[1].equalsIgnoreCase("on") || parts[1].equalsIgnoreCase("off"))) {
            body.addProperty("type", "maintenance");
            body.addProperty("enabled", parts[1].equalsIgnoreCase("on"));
        } else if (command.equals("motd") && raw.length() > 5) {
            body.addProperty("type", "motd");
            body.addProperty("text", raw.substring(5).trim());
        } else {
            throw new IllegalArgumentException("Commands: status, protocols, players, audit [limit], kick <player> [reason], ban <player>, unban <player>, maintenance on|off, motd <text>, save.");
        }
        return new Request("/admin/v1/commands", body);
    }

    private record Request(String path, JsonObject body) {}
}
