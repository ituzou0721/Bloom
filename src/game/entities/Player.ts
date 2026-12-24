import Phaser from "phaser";
import Entity from "./Entity.ts";
import WorldScene from "../scenes/WorldScene.ts";

export default class Player extends Entity {
    keys: any;

    worldScene: WorldScene;

    attackRange = 50;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        // プレイヤー生成
        super(scene, x, y, 100, 5, "player");

        // キー入力
        if (scene.input.keyboard) {
            this.keys = scene.input.keyboard.addKeys({
                up: "W",
                down: "S",
                left: "A",
                right: "D",
                space: "SPACE",
            });
        }

        // シーン取得
        this.worldScene = scene.scene.get("WorldScene") as WorldScene;
    }

    update() {
        this.playerMove();

        if (this.isAttackPressed()) {
            const entities = this.worldScene.getEntitiesInCircle(this.x, this.y, this.attackRange);
            entities.forEach(entity => {
                if (entity.tag === "enemy") {
                    entity.takeDamage(20);
                }
            });
        }
    }

    // プレイヤーの移動
    playerMove() {
        if (!this.isAlive) return;
        if (!this.isAlive) return;

        if (this.keys?.left?.isDown) {
            this.sprite.x -= this.velocity;
        }

        if (this.keys?.right?.isDown) {
            this.sprite.x += this.velocity;
        }

        if (this.keys?.up?.isDown) {
            this.sprite.y -= this.velocity;
        }

        if (this.keys?.down?.isDown) {
            this.sprite.y += this.velocity;
        }
    }

    // 攻撃ボタンが押されたか
    isAttackPressed(): boolean {
        return Phaser.Input.Keyboard.JustDown(this.keys?.space);
    }

    // 攻撃範囲を取得
    createAttackArea(): Phaser.Geom.Rectangle {
        const attackWidth = 60;
        const attackHeight = 40;

        const attackX = this.sprite.x + 40;

        return new Phaser.Geom.Rectangle(
            attackX - attackWidth / 2,
            this.sprite.y - attackHeight / 2,
            attackWidth,
            attackHeight,
        );
    }

    // ダメージ処理
    takeDamage(amount: number) {
        this.hp = Math.max(0, this.hp - amount);
    }

    // 生存判定
    get isAlive(): boolean {
        return this.hp > 0;
    }
}
