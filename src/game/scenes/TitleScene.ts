import Phaser from "phaser";

export default class TitleScene extends Phaser.Scene {
	constructor() {
		super("TitleScene");
	}

	create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

		//背景
		this.add.rectangle(
			centerX,
			centerY,
			960,
			540,
			0x263c32
		);

		//タイトル
		this.add.text(centerX,centerY-100,"Bloom",{
			fontSize: "100px",
			color: "#d8f0c8",
			fontStyle: "bold"
		}).setOrigin(0.5);

		//スタートボタン
		const startButton = this.add.text(centerX, centerY + 50, "Start", {
			fontSize: "32px",
			color: "#ffffff",
			backgroundColor: "#66865f",
			padding: { x: 20, y: 10 },
		}).setOrigin(0.5).setInteractive();

		startButton.on("pointerdown", () => {
			this.scene.start("WorldScene");
		});
	}
}