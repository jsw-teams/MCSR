package dev.mcsr.client.mixin;

import dev.mcsr.client.admin.McsrAdminScreen;
import net.minecraft.client.MinecraftClient;
import net.minecraft.client.gui.Element;
import net.minecraft.client.gui.screen.Screen;
import net.minecraft.client.gui.widget.ButtonWidget;
import net.minecraft.client.gui.widget.TextFieldWidget;
import org.lwjgl.glfw.GLFW;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

import java.util.ArrayList;
import java.util.List;

@Mixin(MinecraftClient.class)
abstract class AdminUiSmokeTestMixin {
    private static final boolean ENABLED = "1".equals(System.getenv("MCSR_CLIENT_ADMIN_SMOKE_TEST"));
    private static int adminTicksInWorld = -1;

    @Inject(method = "tick", at = @At("TAIL"))
    private void mcsr$runAdminUiProbe(CallbackInfo callback) {
        if (!ENABLED) return;
        MinecraftClient client = (MinecraftClient) (Object) this;
        if (client.player == null || client.world == null) return;
        if (adminTicksInWorld < 0) adminTicksInWorld = 0;
        adminTicksInWorld++;

        if (adminTicksInWorld == 140 && client.currentScreen == null) {
            client.keyboard.onKey(client.getWindow().getHandle(), GLFW.GLFW_KEY_F8, 0, GLFW.GLFW_PRESS, 0);
            System.out.println("[MCSR_ADMIN_TEST] F8_OPEN " + (client.currentScreen instanceof McsrAdminScreen ? "PASS" : "FAIL"));
        }
        if (!(client.currentScreen instanceof McsrAdminScreen screen)) return;

        if (adminTicksInWorld == 150) {
            List<TextFieldWidget> fields = textFields(screen);
            if (fields.size() >= 3) {
                fields.get(0).setText("http://127.0.0.1:8790");
                fields.get(1).setText(System.getenv("MCSR_ADMIN_TEST_TOKEN"));
                System.out.println("[MCSR_ADMIN_TEST] CREDENTIAL_FIELDS " + (!fields.get(1).getText().isEmpty() ? "PASS" : "FAIL"));
            } else {
                System.out.println("[MCSR_ADMIN_TEST] CREDENTIAL_FIELDS FAIL count=" + fields.size());
            }
        }
        if (adminTicksInWorld == 160) click(screen, "状态");
        if (adminTicksInWorld == 190) click(screen, "玩家");
        if (adminTicksInWorld == 220) click(screen, "审计");
        if (adminTicksInWorld == 250) click(screen, "保存");
        if (adminTicksInWorld == 800) click(screen, "维护开启");
        if (adminTicksInWorld == 830) {
            List<TextFieldWidget> fields = textFields(screen);
            if (fields.size() >= 3) fields.get(2).setText("motd MCSR UI integration verified");
            click(screen, "执行");
        }
        if (adminTicksInWorld == 860) click(screen, "维护关闭");
        if (adminTicksInWorld == 950) click(screen, "玩家");
        if (adminTicksInWorld == 1050) {
            List<TextFieldWidget> fields = textFields(screen);
            if (fields.size() >= 3) fields.get(2).setText("kick McsrUiProbe UI integration probe");
            click(screen, "执行");
        }
        if (adminTicksInWorld == 1150) {
            List<TextFieldWidget> fields = textFields(screen);
            if (fields.size() >= 3) fields.get(2).setText("ban McsrUiBanProbe");
            click(screen, "执行");
        }
        if (adminTicksInWorld == 1250) {
            List<TextFieldWidget> fields = textFields(screen);
            if (fields.size() >= 3) fields.get(2).setText("unban McsrUiBanProbe");
            click(screen, "执行");
            System.out.println("[MCSR_ADMIN_TEST] PROBE_COMPLETE");
        }
    }

    private static List<TextFieldWidget> textFields(Screen screen) {
        List<TextFieldWidget> fields = new ArrayList<>();
        for (Element child : screen.children()) if (child instanceof TextFieldWidget field) fields.add(field);
        return fields;
    }

    private static void click(Screen screen, String label) {
        for (Element child : screen.children()) {
            if (!(child instanceof ButtonWidget button) || !button.getMessage().getString().equals(label)) continue;
            double x = button.getX() + button.getWidth() / 2.0;
            double y = button.getY() + button.getHeight() / 2.0;
            boolean accepted = screen.mouseClicked(x, y, 0);
            screen.mouseReleased(x, y, 0);
            System.out.println("[MCSR_ADMIN_TEST] CLICK action=" + stableButtonName(label) + " accepted=" + accepted);
            return;
        }
        System.out.println("[MCSR_ADMIN_TEST] CLICK action=" + stableButtonName(label) + " accepted=false missing");
    }

    private static String stableButtonName(String label) {
        return switch (label) {
            case "状态" -> "status";
            case "玩家" -> "players";
            case "审计" -> "audit";
            case "保存" -> "save";
            case "维护开启" -> "maintenance_on";
            case "维护关闭" -> "maintenance_off";
            case "执行" -> "execute";
            default -> "unknown";
        };
    }
}
