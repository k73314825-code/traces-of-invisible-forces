

let particles = [];
let gravity;

function setup() {
  createCanvas(800, 600);
  gravity = createVector(0, 0.1);

  for (let i = 0; i < 35; i++) {
    particles.push(new Particle());
  }

  background(20);
}

function draw() {
  background(20, 25);

  for (let p of particles) {
    let force = p5.Vector.sub(
      p.pos,
      createVector(mouseX, mouseY)
    );

    force.setMag(0.05);

    p.applyForce(force);
    p.applyForce(gravity);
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
    this.mass = random(1, 5);
    this.acc = createVector(0, 0);
  }

  applyForce(force) {
    let f = p5.Vector.div(force, this.mass);
    this.acc.add(f);
  }

  update() {
    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  display() {
    noStroke();

    let blue = map(this.mass, 1, 5, 150, 255);
    let alpha = map(this.mass, 1, 5, 120, 255);

    fill(blue, blue, 255, alpha);
    circle(this.pos.x, this.pos.y, this.mass * 4);
  }

  checkEdges() {
    if (this.pos.x < 0 || this.pos.x > width) this.vel.x *= -1;
    if (this.pos.y < 0 || this.pos.y > height) this.vel.y *= -1;
  }
}
