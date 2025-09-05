import { createHpBar } from "../components/hpBar";

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    preload() {
        this.load.image('basicIcon', '/assets/icone/icone_player_basic.png')
    }


    create() {
        this.input.once('pointerdown', () => {
            this.scene.start('GameScene');
        });
    }
}
