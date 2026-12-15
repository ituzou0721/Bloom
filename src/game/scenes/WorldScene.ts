
import Phaser from "phaser";

export default class WorldScene extends Phaser.Scene {
  // オブジェクト
  player: any;
  enemy: any;

  // キー入力
  keys: any;

  // プレイヤーのステータス
  velocity = 5;
  hp = 100;
  maxHp =100;

  // 敵のステータス
  enemyVelocity = 1;
  attackCooldown: number = 0;

  constructor() {
    super("WorldScene");
  }

  create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    // プレイヤー生成
    this.player = this.add.circle(centerX, centerY, 20, 0x66865f);

    // 敵生成
    this.enemy = this.add.circle(centerX + 100, centerY + 100, 20, 0x865f5f);

    if (this.input.keyboard) {
      this.keys = this.input.keyboard.addKeys({
        up: "W",
        down: "S",
        left: "A",
        right: "D",
      });
    }
  }

  update() {
    if (this.keys?.left?.isDown) {
      this.player.x -= this.velocity;
    }
    if (this.keys?.right?.isDown) {
      this.player.x += this.velocity;
    }
    if (this.keys?.up?.isDown) {
      this.player.y -= this.velocity;
    }
    if (this.keys?.down?.isDown) {
      this.player.y += this.velocity;
    }

    // 敵の処理
    this.enemyAction(this.Phaser.delta);
  }

  enemyAction(delta: number) {
    if (attackCooldown > 0) attackCooldown -= delta;

    const direction = new Phaser.Math.Vector2(
      this.player.x - this.enemy.x,
      this.player.y - this.enemy.y
    );

    const distance = direction.length();

    if (distance > 40) {
      direction.normalize();

      this.enemy.x += direction.x * this.enemyVelocity;
      this.enemy.y += direction.y * this.enemyVelocity;
    } else if (attackCooldown <= 0) {
      this.hp -= 5;
      this.attackCooldown = 1000;
    }
  }
}
