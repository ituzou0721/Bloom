
import Phaser from "phaser";
import WorldScene from "./game/scenes/WorldScene";
import TitleScene from "./game/scenes/TitleScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,

  width: 960,
  height: 540,

  parent: "app",

  backgroundColor: "#263c32",

  pixelArt: true,
  roundPixels: true,

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  scene: [
    //TitleScene,
    WorldScene
    ]
};

new Phaser.Game(config);
