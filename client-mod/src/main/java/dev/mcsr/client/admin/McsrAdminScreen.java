package dev.mcsr.client.admin;

import net.minecraft.client.MinecraftClient;
import net.minecraft.client.gui.DrawContext;
import net.minecraft.client.gui.screen.Screen;
import net.minecraft.client.gui.widget.ButtonWidget;
import net.minecraft.client.gui.widget.TextFieldWidget;
import dev.mcsr.client.McsrClientMod;
import net.minecraft.text.OrderedText;
import net.minecraft.text.Style;
import net.minecraft.text.Text;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class McsrAdminScreen extends Screen {
    private static final ExecutorService API = Executors.newSingleThreadExecutor(task -> {
        Thread thread = new Thread(task, "mcsr-admin-api");
        thread.setDaemon(true);
        return thread;
    });
    private final List<String> output = new ArrayList<>();
    private TextFieldWidget endpointField;
    private TextFieldWidget tokenField;
    private TextFieldWidget commandField;
    private boolean requestPending;

    public McsrAdminScreen() {
        super(Text.literal("MCSR 管理对话框"));
        output.add("MCSR 管理面板就绪。输入 help 查看命令。");
        output.add("管理员令牌仅保存在本次面板会话内。");
    }

    @Override
    protected void init() {
        int inputWidth = Math.max(120, width - 40);
        endpointField = addDrawableChild(new TextFieldWidget(textRenderer, 20, 42, inputWidth, 20, Text.literal("管理 API 地址")));
        endpointField.setMaxLength(256);
        endpointField.setText(McsrClientMod.adminApiUrl());
        tokenField = addDrawableChild(new TextFieldWidget(textRenderer, 20, 67, inputWidth, 20, Text.literal("管理员令牌")));
        tokenField.setMaxLength(512);
        tokenField.setRenderTextProvider((value, firstCharacterIndex) ->
                OrderedText.styledForwardsVisitedString("•".repeat(value.length()), Style.EMPTY));

        int gap = 6;
        int buttonWidth = Math.max(54, (width - 40 - gap * 3) / 4);
        int buttonY = 94;
        addButton("状态", "status", 20, buttonY, buttonWidth);
        addButton("玩家", "players", 20 + buttonWidth + gap, buttonY, buttonWidth);
        addButton("审计", "audit", 20 + (buttonWidth + gap) * 2, buttonY, buttonWidth);
        addButton("保存", "save", 20 + (buttonWidth + gap) * 3, buttonY, buttonWidth);
        int secondY = buttonY + 24;
        addButton("维护开启", "maintenance on", 20, secondY, buttonWidth);
        addButton("维护关闭", "maintenance off", 20 + buttonWidth + gap, secondY, buttonWidth);

        commandField = addDrawableChild(new TextFieldWidget(textRenderer, 20, height - 34, width - 108, 20, Text.literal("命令")));
        commandField.setMaxLength(512);
        commandField.setPlaceholder(Text.literal("players / kick Steve / ban Steve / motd ..."));
        addDrawableChild(ButtonWidget.builder(Text.literal(requestPending ? "处理中" : "执行"), button -> execute(commandField.getText()))
                .dimensions(width - 80, height - 34, 60, 20).build());
        commandField.setEditable(true);
    }

    private void addButton(String label, String command, int x, int y, int buttonWidth) {
        addDrawableChild(ButtonWidget.builder(Text.literal(label), button -> execute(command))
                .dimensions(x, y, buttonWidth, 20).build());
    }

    private void execute(String command) {
        if (requestPending) return;
        String raw = command == null ? "" : command.trim();
        if (raw.isEmpty()) return;
        append("mcsr> " + raw);
        if (raw.equalsIgnoreCase("help")) {
            append("status, protocols, players, audit [limit], kick <player> [reason], ban <player>, unban <player>, maintenance on|off, motd <text>, save");
            return;
        }
        requestPending = true;
        String endpoint = endpointField.getText();
        String token = tokenField.getText();
        CompletableFuture.supplyAsync(() -> {
            try { return McsrAdminApi.execute(endpoint, token, raw); }
            catch (Exception exception) { throw new RuntimeException(exception); }
        }, API).whenComplete((result, error) -> MinecraftClient.getInstance().execute(() -> {
            requestPending = false;
            if (error != null) {
                Throwable cause = error.getCause() == null ? error : error.getCause();
                append("ERROR: " + (cause.getMessage() == null ? cause.getClass().getSimpleName() : cause.getMessage()));
            } else {
                append(result);
            }
        }));
    }

    private void append(String line) {
        output.add(line);
        while (output.size() > 200) output.remove(0);
        if ("1".equals(System.getenv("MCSR_CLIENT_ADMIN_SMOKE_TEST"))) {
            System.out.println("[MCSR_ADMIN_TEST] OUTPUT " + line);
        }
    }

    @Override
    public void render(DrawContext context, int mouseX, int mouseY, float delta) {
        renderBackground(context);
        context.drawText(textRenderer, title, 20, 18, 0x8FFFC6, false);
        context.drawText(textRenderer, Text.literal("F8 打开 · HTTPS 远程管理请填写 HTTPS 地址"), 20, 30, 0x91A7B2, false);
        super.render(context, mouseX, mouseY, delta);
        int panelTop = 145;
        int panelBottom = height - 46;
        context.fill(20, panelTop, width - 20, panelBottom, 0xE9080D12);
        int rows = Math.max(1, (panelBottom - panelTop - 12) / 12);
        int start = Math.max(0, output.size() - rows);
        int y = panelTop + 7;
        for (int index = start; index < output.size(); index++) {
            String line = output.get(index);
            for (OrderedText wrapped : textRenderer.wrapLines(Text.literal(line), width - 52)) {
                if (y > panelBottom - 10) break;
                context.drawText(textRenderer, wrapped, 28, y, 0xA9D8C3, false);
                y += 12;
            }
        }
    }

    @Override
    public boolean keyPressed(int keyCode, int scanCode, int modifiers) {
        if (keyCode == 256) { close(); return true; }
        if (keyCode == 257 && commandField != null && commandField.isFocused()) {
            execute(commandField.getText());
            commandField.setText("");
            return true;
        }
        return super.keyPressed(keyCode, scanCode, modifiers);
    }
}
