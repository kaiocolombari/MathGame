import Phaser, { Physics } from 'phaser';
import { MenuScene } from './scenes/Menu';
import Demo from './scenes/Game';
import { mainMenuScene } from './scenes/MainMenu';


export default {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#33A5E7',
  scene: [MenuScene, Demo, mainMenuScene],
  scale: {
    width: 1024,
    height: 1120,
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  Physics:{
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  }
};