import { Scene } from "phaser";
import Character from "./playerStats";

export const createCharacter1 = (scene: Phaser.Scene, character: Character) => {
    const player = scene.add.sprite(435, 720, character.spriteKey);
    player.anims.play(character.animationKey, true);
    return player;
}

export const createCharacter2 = (scene: Phaser.Scene, character: Character) => {
    const player = scene.add.sprite(695, 410, character.spriteKey);
    player.anims.play(character.animationKey, true);
    return player;
}

export const createCharacter1Red = (scene: Phaser.Scene, character: Character) =>{
    const player = scene.add.sprite(435, 720, character.spriteKey);
    player.anims.play(character.animationKey, true);
    return player;
}

export const createCharacter2Red = (scene: Phaser.Scene, character: Character) =>{
    const player = scene.add.sprite(695, 410, character.spriteKey);
    player.anims.play(character.animationKey, true);
    return player;
}

export const loadSprites = (scene: Phaser.Scene): void => {
    scene.load.spritesheet('player1_idle_back', '/assets/tux_idle_back.png', {
        frameWidth: 156,
        frameHeight: 211,
        spacing: 2
    });

    scene.load.spritesheet('player2_idle_front', '/assets/tux_idle_front.png', {
        frameWidth: 149 * 0.50,
        frameHeight: 160 * 0.50,
        spacing: 2
    });

    scene.load.spritesheet('player_1_idle_back_red', '/assets/tux_idle_back_red.png', {
        frameWidth: 156,
        frameHeight: 211,
        spacing: 2
    });

    scene.load.spritesheet('player_2_idle_front_red', '/assets/tux_idle_front_red.png', {
        frameWidth: 147 * 0.50,
        frameHeight: 160 * 0.50,
        spacing: 2
    });
}


export const createAnimation = (scene: Phaser.Scene): void => {
    scene.anims.create({
        key: 'player1_idle_back',
        frames: scene.anims.generateFrameNumbers('player1_idle_back', { start: 0, end: 2 }),
        frameRate: 2,
        repeat: -1,
        yoyo: true
    });

    scene.anims.create({
        key: 'player2_idle_front',
        frames: scene.anims.generateFrameNumbers('player2_idle_front', { start: 0, end: 3 }),
        frameRate: 2,
        repeat: -1,
        yoyo: true
    });
    scene.anims.create({
        key: 'player_1_idle_back_red',
        frames: scene.anims.generateFrameNumbers('player_1_idle_back_red', { start: 0, end: 2 }),
        frameRate: 2,
        repeat: -1,
        yoyo: true
    });

    scene.anims.create({
        key: 'player_2_idle_front_red',
        frames: scene.anims.generateFrameNumbers('player_2_idle_front_red', { start: 0, end: 3 }),
        frameRate: 2,
        repeat: -1,
        yoyo: true
    });
}