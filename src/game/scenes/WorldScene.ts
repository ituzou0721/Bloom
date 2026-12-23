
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

  // 敵のステータス
  enemyVelocity = 1;
  enemyHP = 100;
  attackCooldown = 500; // ミリ秒
  lastAttackTime = 0;
  attackRange = 60;

  attackGraphics: Phaser.GameObjects.Graphics | undefined;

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

    this.attackGraphics = this.add.graphics();

    if (this.input.keyboard) {
      this.keys = this.input.keyboard.addKeys({
        up: "W",
        down: "S",
        left: "A",
        right: "D",
        space: "SPACE",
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

    if (Phaser.Input.Keyboard.JustDown(this.keys?.space)) {
      this.attack();
    }

    if (this.enemyHP > 0 && this.hp > 0) {
        const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.enemy.x,
        this.enemy.y
      );
      if (dist < this.attackRange) {
        const now = this.time.now;
        if (now - this.lastAttackTime >= this.attackCooldown) {
          this.lastAttackTime = now;
          this.hp -= 10;
          console.log("Player HP:", this.hp);
        }
      }
    }

    if (this.enemyHP <= 0) {
      this.enemy.destroy();
    }
    if (this.hp <= 0) {
      this.player.destroy();
    }

    this.enemyMovement();

    this.attackGraphics?.clear();
    this.attackGraphics?.fillStyle(0xff0000, 0.5);
    this.attackGraphics?.fillRect(
      this.player.x + (this.player.flipX ? -40 : 40) - 30,
      this.player.y - 20,
      60,
      40
    );

    this.attackGraphics?.fillCircle(this.enemy.x, this.enemy.y, this.attackRange);
  }

  enemyMovement() {
    const direction = new Phaser.Math.Vector2(
      this.player.x - this.enemy.x,
      this.player.y - this.enemy.y
    );

    const distance = direction.length();

    if (distance > 40) {
      direction.normalize();

      this.enemy.x += direction.x * this.enemyVelocity;
      this.enemy.y += direction.y * this.enemyVelocity;
    }
  }

  attack() {
    if (this.hp <= 0 || this.enemyHP <= 0) {
      return;
    }
    const attackWidth = 60;
    const attackHeight = 40;

    const direction = this.player.flipX ? -1 : 1;

    const attackX = this.player.x + direction * 40;
    const attackY = this.player.y;

    const attackArea = new Phaser.Geom.Rectangle(
      attackX - attackWidth / 2,
      attackY - attackHeight / 2,
      attackWidth,
      attackHeight
    );

    if (Phaser.Geom.Rectangle.Overlaps(attackArea, this.enemy.getBounds())) {
      this.enemyHP -= 10;
      console.log("Enemy HP:", this.enemyHP);
    }
  }
}
