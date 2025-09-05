import Phaser from 'phaser';
import GameScene from './scenes/Game';
import { MenuScene } from './scenes/Menu';
import Demo from './scenes/Game';
import config from './config';
import { mainMenuScene} from './scenes/MainMenu';
import { OptionScene } from './scenes/Option';


new Phaser.Game(
  Object.assign(config, {
    scene: [mainMenuScene, Demo, MenuScene, OptionScene]
  })
);
