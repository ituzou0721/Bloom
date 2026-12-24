
import Phaser from "phaser";
import Entity from "./Entity.ts";
import WorldScene from "../scenes/WorldScene.ts";


export default class Enemy extends Entity {

    velocity = 1;
    hp = 100;

    attackRange = 45;
    attackCooldown = 500;
    private lastAttackTime = 0;

    worldScene: WorldScene;

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number
    ) {
        // 敵生成
        super(scene, x, y, 100, 1, "enemy");

        this.worldScene = scene.scene.get("WorldScene") as WorldScene;
    }

    // 敵の更新
    update() {
        const target = this.worldScene.player;

        this.move(target);

        if (this.canAttack(target, Date.now())) {
            target.takeDamage(10);
            this.lastAttackTime = Date.now();
        }
    }

    // プレイヤーを追跡
    move(target: Entity) {
        if (!this.isAlive || !target.isAlive) return;

        const direction = new Phaser.Math.Vector2(
            target.sprite.x - this.sprite.x,
            target.sprite.y - this.sprite.y
        );

        const distance = direction.length();

        if (distance > 40) {
            direction.normalize();

            this.sprite.x += direction.x * this.velocity;
            this.sprite.y += direction.y * this.velocity;
        }
    }

    // 攻撃範囲を作成
    createAttackArea(): Phaser.Geom.Circle {
        return new Phaser.Geom.Circle(
            this.sprite.x,
            this.sprite.y,
            this.attackRange
        );
    }

    canAttack(target: Entity, now: number): boolean {
        if (!this.isAlive || !target.isAlive) return false;

        // 攻撃範囲内にターゲットがいるか判定
        const positionCheck = Phaser.Geom.Intersects.CircleToRectangle(
            this.createAttackArea(),
            target.sprite.getBounds()
        );
        // 攻撃クールダウン判定
        const coolDownCheck = now - this.lastAttackTime >= this.attackCooldown;

        return positionCheck && coolDownCheck;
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
