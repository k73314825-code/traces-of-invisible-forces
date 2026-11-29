

let particles = [];

function setup() {
  createCanvas(800, 600);

  // 입자 35개 생성
  for (let i = 0; i < 35; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  background(20);

  // 모든 입자 업데이트 및 화면 표시
  for (let p of particles) {
    p.update();
    p.display();
    p.checkEdges();
  }
}

// 입자 클래스
class Particle {
  constructor() {
    // 초기 위치
    this.pos = createVector(
      random(width),
      random(height)
    );

    // 초기 속도
    this.vel = p5.Vector.random2D();
    this.vel.mult(random(0.5, 2));
  }

  // 입자 이동
  update() {
    this.pos.add(this.vel);
  }

  // 입자 그리기
  display() {
    noStroke();
    fill(180, 210, 255);
    circle(this.pos.x, this.pos.y, 6);
  }

  // 화면 경계에서 튕기기
  checkEdges() {
    if (this.pos.x < 0 || this.pos.x > width) {
      this.vel.x *= -1;
    }

    if (this.pos.y < 0 || this.pos.y > height) {
      this.vel.y *= -1;
    }
  }
}
