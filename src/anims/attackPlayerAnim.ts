export const Player1Attack = (
    scene: Phaser.Scene,
    player1: Phaser.GameObjects.Sprite,
    originalX = 435,
    originalY = 720,
    targetX = 695,
    targetY = 410
): void => {

    const attackX = originalX + (targetX - originalX) * 0.6;
    const attackY = originalY + (targetY - originalY) * 0.6;

    player1.anims.stop();

    scene.tweens.add({
        targets: player1,
        x: attackX,
        y: attackY,
        duration: 150,
        ease: 'Power2',
        onComplete: () => {

            const hitEffect = scene.add.sprite(targetX, targetY, 'hit_effect');
            hitEffect.setDepth(10);
            hitEffect.play('hit_effect');

            hitEffect.on('animationcomplete', () => {
                hitEffect.destroy();
            });

            scene.time.delayedCall(100, () => {
                scene.tweens.add({
                    targets: player1,
                    x: originalX,
                    y: originalY,
                    duration: 150,
                    ease: 'Power2',
                    onComplete: () => {
                        player1.anims.play('player1_idle_back', true);
                    }
                });
            });
        }
    });
};

export const Player2Attack = (
    scene: Phaser.Scene,
    player1: Phaser.GameObjects.Sprite,
    originalX = 435,
    originalY = 720,
    targetX = 695,
    targetY = 410
): void => {

    const attackX = originalX + (targetX - originalX) * 0.6;
    const attackY = originalY + (targetY - originalY) * 0.6;

    player1.anims.stop();

    scene.tweens.add({
        targets: player1,
        x: attackX,
        y: attackY,
        duration: 150,
        ease: 'Power2',
        onComplete: () => {

            const hitEffect = scene.add.sprite(targetX, targetY, 'hit_effect');
            hitEffect.setDepth(10);
            hitEffect.play('hit_effect');

            hitEffect.on('animationcomplete', () => {
                hitEffect.destroy();
            });

            scene.time.delayedCall(100, () => {
                scene.tweens.add({
                    targets: player1,
                    x: originalX,
                    y: originalY,
                    duration: 150,
                    ease: 'Power2',
                    onComplete: () => {
                        player1.anims.play('player_1_idle_back_red', true);
                    }
                });
            });
        }
    });
};


export const loadSpriteattack = (scene: Phaser.Scene): void => {
    scene.load.spritesheet('hit_effect', '/assets/efect/atackEfect.png', {
        frameWidth: 175,
        frameHeight: 212,
    });
};

export const animsSpriteattack = (scene: Phaser.Scene): void => {
    scene.anims.create({
        key: 'hit_effect',
        frames: scene.anims.generateFrameNumbers('hit_effect', { start: 0, end: 3 }),
        frameRate: 10,
    });
}
