import Phaser from "phaser";

export default class TitleScene extends Phaser.Scene {
	constructor() {
		super("TitleScene";
	}

	create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

		//背景
		this.add.rectangle(
			centerX,
			centerY,
			960，
			540,
			0x263c32
		);

		//タイトル
		this.add.text(centerX,centerY+40,"Bloom",{
			fontSize: "76px",
			color: "#d8f0c8"
			fontSize: "bold"
		}).setOrigin(0.5)
	}
}