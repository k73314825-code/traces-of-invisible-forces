

let particles = [];

function setup() {
  createCanvas(800, 600);

  for (let i = 0; i < 35; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  background(20);

  for (let p of particles) {
    p.update();
    p.display();
    p.checkEdges();
  }
}

class Particle {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = p5.Vector.random2D();
    this.vel.mult(random(0.5, 2));

    // 입자마다 서로 다른 질량 부여
    this.mass = random(1, 5);
  }

  update() {
    this.pos.add(this.vel);
  }

  display() {
    noStroke();
    fill(180, 210, 255);
    circle(this.pos.x, this.pos.y, this.mass * 4);
  }

  checkEdges() {
    if (this.pos.x < 0 || this.pos.x > width) this.vel.x *= -1;
    if (this.pos.y < 0 || this.pos.y > height) this.vel.y *= -1;
  }
}
