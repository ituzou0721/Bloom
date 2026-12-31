import Phaser from "phaser";
import Entity from "./Entity.ts";
import WorldScene from "../scenes/WorldScene.ts";

export default class Player extends Entity {
    keys: any;

    worldScene: WorldScene;

    attackRange = new Phaser.Math.Vector2(20, 25);

    direction = 3;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        // プレイヤー生成
        super(scene, x, y, 100, 1.25, "player");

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
            let entities = null;
            switch (this.direction) {
                case 0:
                    entities = this.worldScene.getEntitiesInRectangle(this.sprite.x + 2.5,
                        this.sprite.y - this.attackRange.y / 2, this.attackRange.x, this.attackRange.x);
                    break;
                case 1:
                    entities = this.worldScene.getEntitiesInRectangle(this.sprite.x - this.attackRange.y / 2,
                        this.sprite.y - this.attackRange.x - 2.5, this.attackRange.y, this.attackRange.x);
                    break;
                case 2:
                    entities = this.worldScene.getEntitiesInRectangle(this.sprite.x - (this.attackRange.x + 2.5),
                        this.sprite.y - this.attackRange.y / 2, this.attackRange.x, this.attackRange.x);
                    break;
                case 3:
                    entities = this.worldScene.getEntitiesInRectangle(this.sprite.x - this.attackRange.y / 2,
                        this.sprite.y + 2.5, this.attackRange.y, this.attackRange.x);
                    break;
            }
            entities?.forEach(entity => {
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
        if (this.isKb) return;

        if (this.keys?.left?.isDown) {
            this.sprite.x -= this.velocity;
            this.direction = 2;
        }

        if (this.keys?.right?.isDown) {
            this.sprite.x += this.velocity;
            this.direction = 0;
        }

        if (this.keys?.up?.isDown) {
            this.sprite.y -= this.velocity;
            this.direction = 1;
        }

        if (this.keys?.down?.isDown) {
            this.sprite.y += this.velocity;
            this.direction = 3;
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
