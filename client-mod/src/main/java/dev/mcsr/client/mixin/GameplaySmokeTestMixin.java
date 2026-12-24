package dev.mcsr.client.mixin;

import net.minecraft.block.Blocks;
import net.minecraft.client.MinecraftClient;
import net.minecraft.item.ItemStack;
import net.minecraft.util.Hand;
import net.minecraft.util.hit.BlockHitResult;
import net.minecraft.util.math.BlockPos;
import net.minecraft.util.math.Direction;
import net.minecraft.util.math.Vec3d;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(MinecraftClient.class)
abstract class GameplaySmokeTestMixin {
    private static final boolean ENABLED = "1".equals(System.getenv("MCSR_CLIENT_AUTOPLAY_TEST"));
    private static int gameplayTicksInWorld = -1;
    private static BlockPos targetBlock;
    private static BlockPos placedBlock;
    private static boolean breaking;

    @Inject(method = "tick", at = @At("TAIL"))
    private void mcsr$runLocalPlayProbe(CallbackInfo callback) {
        if (!ENABLED) return;
        MinecraftClient client = (MinecraftClient) (Object) this;
        if (client.player == null || client.world == null || client.interactionManager == null) return;

        if (gameplayTicksInWorld < 0) {
            gameplayTicksInWorld = 0;
            targetBlock = new BlockPos(client.player.getBlockX() + 1, client.player.getBlockY() - 1, client.player.getBlockZ());
            placedBlock = targetBlock.up();
            System.out.println("[MCSR_TEST] WORLD_READY player=" + client.player.getName().getString()
                    + " position=" + client.player.getBlockPos() + " target=" + targetBlock
                    + " targetState=" + client.world.getBlockState(targetBlock));
        }

        gameplayTicksInWorld++;
        if (gameplayTicksInWorld == 40) {
            client.interactionManager.clickCreativeStack(new ItemStack(Blocks.STONE), 36);
            BlockHitResult hit = new BlockHitResult(
                    new Vec3d(targetBlock.getX() + 0.5, targetBlock.getY() + 1.0, targetBlock.getZ() + 0.5),
                    Direction.UP,
                    targetBlock,
                    false
            );
            var result = client.interactionManager.interactBlock(client.player, Hand.MAIN_HAND, hit);
            System.out.println("[MCSR_TEST] PLACE_SENT target=" + placedBlock + " action=" + result);
        }

        if (gameplayTicksInWorld == 80) {
            var state = client.world.getBlockState(placedBlock);
            boolean placed = state.isOf(Blocks.STONE);
            System.out.println("[MCSR_TEST] PLACE_CHECK position=" + placedBlock + " state=" + state + " success=" + placed);
            if (placed) {
                breaking = client.interactionManager.attackBlock(placedBlock, Direction.UP);
                System.out.println("[MCSR_TEST] BREAK_STARTED position=" + placedBlock + " accepted=" + breaking);
            }
        }

        if (gameplayTicksInWorld == 120) {
            var state = client.world.getBlockState(placedBlock);
            boolean removed = state.isAir();
            System.out.println("[MCSR_TEST] BREAK_CHECK position=" + placedBlock + " state=" + state + " success=" + removed);
            breaking = false;
        }
    }
}
