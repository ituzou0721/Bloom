
import Phaser from "phaser";

export default class WorldScene extends Phaser.Scene {
  constructor() {
    super("WorldScene");
  }

  create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    this.add.rectangle(
      centerX,
      centerY,
      960,
      540,
      0x263c32
    );

    this.add.text(centerX, 150, "BLOOM", {
      fontSize: "64px",
      color: "#d8f0c8",
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.circle(
      centerX,
      centerY + 40,
      20,
      0x9bcf91
    );

    this.add.text(
      centerX,
      390,
      "The world is waiting to bloom.",
      {
        fontSize: "20px",
        color: "#ffffff"
      }
    ).setOrigin(0.5);
  }
}
