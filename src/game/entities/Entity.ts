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

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        maxHp: number,
        velocity: number,
        tag: Tag
    ) {
        this.sprite = scene.add.circle(x, y, 20, tag === "player" ? 0x66865f : 0x865f5f);
        this.hp = maxHp;
        this.maxHp = maxHp;
        this.velocity = velocity;
        this.tag = tag;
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
    takeDamage(amount: number) {
        if (!this.isAlive) return;

        this.hp = Math.max(0, this.hp - amount);
    }

    // オブジェクト破棄
    destroy() {
        this.sprite.destroy();
    }
}