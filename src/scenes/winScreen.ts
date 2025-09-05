export default class WinScreen extends Phaser.Scene {
    constructor() {
        super('winScreen');
    }

    preload(){
        this.load.image('backWin', '/assets/utils/mainMenuback.png');
        this.load.image('player1', '/assets/tux_idle_front.png');
        this.load.image('player2', '/assets/tux_idle_front_red.png');
    }
}