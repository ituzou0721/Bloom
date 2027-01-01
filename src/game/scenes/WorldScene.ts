
import Phaser from "phaser";

import Player from "../entities/Player";
import Enemy from "../entities/Enemy";
import Entity from "../entities/Entity";

import mapData from "../../assets/maps/chapter-0.json";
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
      "GroundLayer",
      tileset
    );
    const wallLayer = map.createLayer(
      "WallLayer",
      tileset
    );
    const optionLayer = map.createLayer(
      "OptionLayer",
      tileset
    );
    const lineLayer = map.createLayer(
      "LineLayer",
      tileset
    )
    const backgroundLayer = map.createLayer(
      "BackgroundLayer",
      tileset
    )

    if (!groundLayer || !wallLayer || !optionLayer || !lineLayer) {
      throw new Error("マップレイヤーを読み込めませんでした");
    }

    groundLayer.setPosition(240, 8.5*16);
    wallLayer.setPosition(240, 8.5*16);
    optionLayer.setPosition(240, 8.5*16);
    lineLayer.setPosition(240, 8.5*16);

    backgroundLayer?.setDepth(0);
    groundLayer.setDepth(1);
    wallLayer.setDepth(2);
    optionLayer.setDepth(3);
    lineLayer.setDepth(4)

    // プレイヤー生成
    this.player = new Player(
      this,
      centerX,
      centerY
    );

    this.player.sprite.setDepth(4);

    // 敵とプレイヤーをリストに追加
    this.entities.push(this.player);

    // プレイヤーのHPバーを表示
    this.add.rectangle(205, 25, 400, 40, 0x404040);
    this.hpBar = this.add.rectangle(205, 25, 400, 40, 0xd93a49);

    // Graphics生成
    this.attackGraphics = this.add.graphics();

    // カメラのズーム倍率を設定
    this.cameras.main.setZoom(2);

    this.cameras.main.roundPixels = true;
  }

  update() {
    // プレイヤー更新
    this.player.update();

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

      this.attackGraphics.setDepth(4);

      switch(this.player.direction) {
        case 0:
          this.attackGraphics.fillRect(this.player.sprite.x + 2.5,
                        this.player.sprite.y - this.player.attackRange.y / 2,
                        this.player.attackRange.x, this.player.attackRange.y);
          break;
        case 1:
          this.attackGraphics.fillRect(this.player.sprite.x - this.player.attackRange.y / 2,
                        this.player.sprite.y - this.player.attackRange.x - 2.5,
                        this.player.attackRange.y, this.player.attackRange.x);
          break;
        case 2:
          this.attackGraphics.fillRect(this.player.sprite.x - (this.player.attackRange.x + 2.5),
                        this.player.sprite.y - this.player.attackRange.y / 2,
                        this.player.attackRange.x, this.player.attackRange.y);
          break;
        case 3:
          this.attackGraphics.fillRect(this.player.sprite.x - this.player.attackRange.y / 2,
                        this.player.sprite.y + 2.5,
                        this.player.attackRange.y, this.player.attackRange.x);
          break;
      }
    }
  }
}
