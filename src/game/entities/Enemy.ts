
import Phaser from "phaser";
import Entity from "./Entity.ts";
import WorldScene from "../scenes/WorldScene.ts";


export default class Enemy extends Entity {

    velocity = 0.25;
    hp = 100;

    attackRange = 12.5;
    attackCooldown = 500;
    private lastAttackTime = 0;

    worldScene: WorldScene;

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number
    ) {
        // 敵生成
        super(scene, x, y, 100, 0.25, "enemy");

        this.worldScene = scene.scene.get("WorldScene") as WorldScene;
    }

    // 敵の更新
    update() {
        super.update();

        const target = this.worldScene.player;

        this.move(target);

        if (this.canAttack(target, Date.now())) {
            target.takeDamage(10, this);
            this.lastAttackTime = Date.now();
        }
    }

    // プレイヤーを追跡
    move(target: Entity) {
        if (!this.isAlive || !target.isAlive) return;
        if (this.isKb) return;

        const direction = new Phaser.Math.Vector2(
            target.sprite.x - this.sprite.x,
            target.sprite.y - this.sprite.y
        );

        const distance = direction.length();

        if (distance > 10) {
            direction.normalize();

            this.sprite.x += direction.x * this.velocity;
            this.sprite.y += direction.y * this.velocity;
        }
    }

    canAttack(target: Entity, now: number): boolean {
        if (!this.isAlive || !target.isAlive) return false;

        let positionCheck = false;

        // プレイヤーが攻撃範囲にいるか判定
        const entities = this.worldScene.getEntitiesInCircle(this.sprite.x, this.sprite.y, this.attackRange);
        entities.forEach(entity => {
            if (entity.tag === "player") positionCheck = true;
        })

        // 攻撃クールダウン判定
        const coolDownCheck = now - this.lastAttackTime >= this.attackCooldown;

        return positionCheck && coolDownCheck;
    }

    onDamaged(source?: Entity) {
        console.log("Enemy HP:", this.hp);
        if (source) {
            this.knockback(source, 7);
        }
    }

    // 生存判定
    get isAlive(): boolean {
        return this.hp > 0;
    }
}
