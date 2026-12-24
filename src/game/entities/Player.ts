import Phaser from "phaser";
import Entity from "./Entity.ts";
import WorldScene from "../scenes/WorldScene.ts";

export default class Player extends Entity {
    keys: any;

    worldScene: WorldScene;

    attackRange = 70;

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
        super.update();

        this.playerMove();

        // 攻撃処理
        if (this.isAttackPressed()) {
            const entities = this.worldScene.getEntitiesInCircle(this.x, this.y, this.attackRange);
            entities.forEach(entity => {
                console.log(`Attacked ${entity.tag}`);
                if (entity.tag === "enemy") {
                    entity.takeDamage(20, this);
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


    onDamaged(source?: Entity) {
        console.log("Player HP:", this.hp);
        if (source) {
            this.knockback(source, 7);
        }
    }

    // 生存判定
    get isAlive(): boolean {
        return this.hp > 0;
    }
}
