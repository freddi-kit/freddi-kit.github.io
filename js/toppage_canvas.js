// p5.js 2.x 用。描くものは前と同じ（ノイズの上に、赤と緑にぶれるタイトル）

// 描く画像とかをObjectとして管理するためのクラス
// これ継承してほしい・・・
class drawObject {
  constructor() {}
  draw() {}
}

class titleObject extends drawObject {
  // p5.js 2.x には preload がないので、読み込んだ画像を受け取る
  constructor(title_image) {
    super();
    this.title_image = title_image;
    this.in_counter = 1;
    this.sin_counter = 1;
  }
  draw() {

    super.draw();
    // タイトルの大きさ、画面に合わせる
    let title_width = min(max(width * 0.5, this.title_image.width), width - 50)
    let title_heigth =
        this.title_image.height * (title_width / this.title_image.width)

    // タイトルがじわーっとなるやつ
    if (this.in_counter < 255) this.in_counter += 5;
    this.sin_counter += 10;
    if (this.sin_counter > 60)
      this.sin_counter = 0;
    tint(255, 0, 0, min(255 / 2, this.in_counter));
    image(this.title_image, width / 2 + 5 * Math.sin(this.sin_counter + 1),
          height / 2, title_width, title_heigth);
    tint(0, 255, 0, min(255 / 2, this.in_counter));
    image(this.title_image, width / 2 - 5 * Math.sin(this.sin_counter / 2),
          height / 2, title_width, title_heigth);

    tint(255, min(255 / 1.5, this.in_counter));
    image(this.title_image, width / 2, height / 2, title_width, title_heigth);

    tint(255, 255); // ココでtintをもとに戻さないと他に影響が出る
  }
}
class noiseObject extends drawObject {
  constructor() {
    super();
    this.noise_num = 10000;
    this.positions = [];
    for (var i = 0; i < this.noise_num; i++) {
      this.positions.push([ int(random(width)), int(random(height)) ]);
    }
  }
  draw() {
    super.draw();
    fill(57, 57, 57);
    noStroke();
    for (var i = 0; i < this.positions.length; i++) {
      rect(this.positions[i][0], this.positions[i][1], height * 0.01,
           height * 0.01);
    }
  }
}

var cnv;    //キャンバスデータ
var title;  //タイトルのオブジェクト管理
var noises; //ノイズ

// リサイズとかがおこった時の関数
function setupWindow() {
  var winSetWidth, winSetHeight;
  winSetWidth = (windowWidth > 640) ? windowWidth / 2 : windowWidth;

  winSetHeight = (windowWidth > 640)
                     ? windowHeight
                     : ((windowHeight / 2 > 300) ? windowHeight / 2 : 300);

  resizeCanvas(winSetWidth, winSetHeight);
}

async function setup() {
  cnv = createCanvas(windowWidth / 2, windowHeight);
  cnv.parent("toppage_canvas");
  setupWindow();
  noSmooth();
  imageMode(CENTER);
  title = new titleObject(await loadImage("./media/title.png"));
}

function draw() {
  noises = new noiseObject();
  // 昼夜の画面の明るさ設定
  background(41, 41, 41);
  noises.draw();

  if (title) title.draw();
}

function windowResized() { setupWindow(); }
