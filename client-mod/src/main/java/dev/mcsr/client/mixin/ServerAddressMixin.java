package dev.mcsr.client.mixin;

import com.google.common.net.HostAndPort;
import dev.mcsr.client.McsrClientMod;
import net.minecraft.client.network.ServerAddress;
import org.spongepowered.asm.mixin.Final;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

@Mixin(ServerAddress.class)
abstract class ServerAddressMixin {
    @Shadow @Final private HostAndPort hostAndPort;

    @Inject(method = "getAddress", at = @At("RETURN"), cancellable = true)
    private void mcsr$routeHost(CallbackInfoReturnable<String> callback) {
        callback.setReturnValue(McsrClientMod.routeAddress(callback.getReturnValue()));
    }

    @Inject(method = "getPort", at = @At("RETURN"), cancellable = true)
    private void mcsr$routePort(CallbackInfoReturnable<Integer> callback) {
        String host = hostAndPort.getHost().toLowerCase(java.util.Locale.ROOT);
        callback.setReturnValue(McsrClientMod.routePort(host, callback.getReturnValue()));
    }
}
