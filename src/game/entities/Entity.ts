import Phaser from "phaser";

// キャラクターのタグ
export type Tag = "player" | "enemy";

// キャラクターの基底クラス
export default abstract class Entity {
    sprite: Phaser.GameObjects.Arc;

    // ステータス
    hp: number;
    maxHp: number;
    velocity: number;
    tag: Tag;
    isKb:boolean;

    // ノックバック
    knockbackForce = new Phaser.Math.Vector2(0, 0);

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        maxHp: number,
        velocity: number,
        tag: Tag,
    ) {
        this.sprite = scene.add.circle(x, y, 5, tag === "player" ? 0x66865f : 0x865f5f);
        this.hp = maxHp;
        this.maxHp = maxHp;
        this.velocity = velocity;
        this.tag = tag;
        this.isKb = false;
    }

    // 更新
    update() {
        this.sprite.x += this.knockbackForce.x;
        this.sprite.y += this.knockbackForce.y;
        this.knockbackForce.scale(0.95); // 減衰
        if (this.knockbackForce.length() < 0.75) {
            this.knockbackForce.set(0, 0);
            this.isKb = false;
        }
    }

    // 座標
    get x(): number {
        return this.sprite.x;
    }

    get y(): number {
        return this.sprite.y;
    }

    // 生存判定
    get isAlive(): boolean {
        return this.hp > 0;
    }

    // ダメージを受ける
    takeDamage(amount: number, source?: Entity) {
        if (!this.isAlive) return;

        this.hp = Math.max(0, this.hp - amount);
        this.onDamaged(source);
    }

    // オブジェクト破棄
    destroy() {
        this.sprite.destroy();
    }

    // ノックバック
    knockback(target: Entity, force: number) {
        const direction = new Phaser.Math.Vector2(
            target.sprite.x - this.sprite.x,
            target.sprite.y - this.sprite.y
        ).normalize();
        this.knockbackForce = direction.scale(-force * 0.25);
        console.log(`${this.tag} knocked back by ${target.tag} with force ${force}`);

        this.isKb = true;
    }

    abstract onDamaged(source?: Entity): void;
}