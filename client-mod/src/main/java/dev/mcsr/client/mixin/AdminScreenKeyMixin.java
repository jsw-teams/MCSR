package dev.mcsr.client.mixin;

import dev.mcsr.client.admin.McsrAdminScreen;
import net.minecraft.client.Keyboard;
import net.minecraft.client.MinecraftClient;
import org.lwjgl.glfw.GLFW;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(Keyboard.class)
abstract class AdminScreenKeyMixin {
    @Inject(method = "onKey", at = @At("TAIL"))
    private void mcsr$openAdmin(long window, int key, int scanCode, int action, int modifiers, CallbackInfo callback) {
        if (key != GLFW.GLFW_KEY_F8 || action != GLFW.GLFW_PRESS) return;
        MinecraftClient client = MinecraftClient.getInstance();
        if (client.player != null && client.currentScreen == null) client.setScreen(new McsrAdminScreen());
    }
}
