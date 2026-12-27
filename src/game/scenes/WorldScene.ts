
import Phaser from "phaser";

import Player from "../entities/Player";
import Enemy from "../entities/Enemy";
import Entity from "../entities/Entity";

import mapData from "../../assets/maps/chapter-0-test.json";
import tilesetImage from "../../assets/maps/chapter-0-tile.png";

export default class WorldScene extends Phaser.Scene {
  // オブジェクト
  player!: Player;
  enemy!: Enemy;

  //エンティティのリスト
  entities: Entity[] = [];

  // HPバー
  hpBar!: Phaser.GameObjects.Rectangle;

  // 攻撃範囲の描画
  attackGraphics!: Phaser.GameObjects.Graphics;

  constructor() {
    super("WorldScene");
  }

  preload() {
    // Tiledのマップデータを読み込む
    this.load.tilemapTiledJSON("firstMap", mapData);

    // タイルセット画像を読み込む
    this.load.image("tiles", tilesetImage);

    this.load.on("loaderror", (file: any) => {
      console.error("読み込み失敗", file.key, file.src);
    })
  }

  create() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    // マップデータを生成
    const map = this.make.tilemap({
      key:"firstMap"
    });

    // Tiledで設定したタイルセットを登録
    const tileset = map.addTilesetImage(
      "chapter-0-tile", "tiles"
    );

    if (!tileset) {
      throw new Error("タイルセット 'Tileset' を読み込めませんでした");
    }

    // タイルレイヤーを作成
    const groundLayer = map.createLayer(
      "Ground",
      tileset
    );
    const wallLayer = map.createLayer(
      "Wall",
      tileset
    );
    const optionLayer = map.createLayer(
      "Option",
      tileset
    );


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

    // プレイヤーのHPバーを表示
    this.add.rectangle(205, 25, 400, 40, 0x404040);
    this.hpBar = this.add.rectangle(205, 25, 400, 40, 0xd93a49);

    // Graphics生成
    this.attackGraphics = this.add.graphics();
  }

  update() {
    // プレイヤー更新
    this.player.update();

    // 敵の更新
    this.enemy.update();

    // 死亡処理
    if (!this.enemy.isAlive) {
      this.enemy.sprite.destroy();
    }

    if (!this.player.isAlive) {
      this.player.sprite.destroy();
    }

    this.hpBar.width = (this.player.hp / this.player.maxHp) * 400

    // 攻撃範囲描画
    this.drawAttackRanges();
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
    return this.entities.filter(entity => {
      return (entity.x >= x && entity.x <= x + width && entity.y >= y && entity.y <= y + height);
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

      switch(this.player.direction) {
        case 0:
          this.attackGraphics.fillRect(this.player.sprite.x + 10,
                        this.player.sprite.y - this.player.attackRange.y / 2,
                        this.player.attackRange.x, this.player.attackRange.y);
          break;
        case 1:
          this.attackGraphics.fillRect(this.player.sprite.x - this.player.attackRange.y / 2,
                        this.player.sprite.y - this.player.attackRange.x - 10,
                        this.player.attackRange.y, this.player.attackRange.x);
          break;
        case 2:
          this.attackGraphics.fillRect(this.player.sprite.x - (this.player.attackRange.x + 10),
                        this.player.sprite.y - this.player.attackRange.y / 2,
                        this.player.attackRange.x, this.player.attackRange.y);
          break;
        case 3:
          this.attackGraphics.fillRect(this.player.sprite.x - this.player.attackRange.y / 2,
                        this.player.sprite.y + 10,
                        this.player.attackRange.y, this.player.attackRange.x);
          break;
      }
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
