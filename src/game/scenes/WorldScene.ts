
import Phaser from "phaser";

import Player from "../entities/Player";
import Enemy from "../entities/Enemy";
import Entity from "../entities/Entity";

export default class WorldScene extends Phaser.Scene {
  // オブジェクト
  player!: Player;
  enemy!: Enemy;

  //エンティティのリスト
  entities: Entity[] = [];

  // 攻撃範囲の描画
  attackGraphics!: Phaser.GameObjects.Graphics;

  constructor() {
    super("WorldScene");
  }

  create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    // プレイヤー生成
    this.player = new Player(
      this,
      centerX,
      centerY
    );

    // 敵生成
    this.enemy = new Enemy(
      this,
      centerX + 100,
      centerY + 100
    );

    // 敵とプレイヤーをリストに追加
    this.entities.push(this.player);
    this.entities.push(this.enemy);

    // Graphics生成
    this.attackGraphics = this.add.graphics();
  }

  update() {
    // プレイヤー更新
    this.player.update();

    // プレイヤー攻撃
    if (this.player.isAttackPressed()) {
      this.attack();
    }

    // 敵の更新
    this.enemy.update();

    // 死亡処理
    if (!this.enemy.isAlive) {
      this.enemy.sprite.destroy();
    }

    if (!this.player.isAlive) {
      this.player.sprite.destroy();
    }

    // 攻撃範囲描画
    this.drawAttackRanges();
  }

  // プレイヤー攻撃
  attack() {
    if (!this.player.isAlive || !this.enemy.isAlive) {
      return;
    }

    const attackArea = this.player.createAttackArea();

    if (
      Phaser.Geom.Rectangle.Overlaps(
        attackArea,
        this.enemy.sprite.getBounds()
      )
    ) {
      this.enemy.takeDamage(10);

      console.log("Enemy HP:", this.enemy.hp);
    }
  }

  // 円形範囲のエンティティを取得
  getEntitiesInCircle(centerX: number, centerY: number, radius: number): Entity[] {
    return this.entities.filter(entity => {
      const distance = Phaser.Math.Distance.Between(
        centerX,
        centerY,
        entity.sprite.x,
        entity.sprite.y
      );
      return distance <= radius;
    });
  }

  // 矩形範囲のエンティティを取得
  getEntitiesInRectangle(x: number, y: number, width: number, height: number): Entity[] {
    const rect = new Phaser.Geom.Rectangle(x, y, width, height);
    return this.entities.filter(entity => {
      return Phaser.Geom.Rectangle.Overlaps(rect, entity.sprite.getBounds());
    });
  }

  // 攻撃範囲の描画
  drawAttackRanges() {
    this.attackGraphics.clear();

    // プレイヤーの攻撃範囲
    if (this.player.isAlive) {
      this.attackGraphics.fillStyle(
        0xff0000,
        0.5
      );

      this.attackGraphics.fillCircle(
        this.player.sprite.x,
        this.player.sprite.y,
        this.player.attackRange
      );
    }

    // 敵の攻撃範囲
    if (this.enemy.isAlive) {
      this.attackGraphics.fillStyle(
        0xff0000,
        0.5
      );

      this.attackGraphics.fillCircle(
        this.enemy.sprite.x,
        this.enemy.sprite.y,
        this.enemy.attackRange
      );
    }
  }
}
