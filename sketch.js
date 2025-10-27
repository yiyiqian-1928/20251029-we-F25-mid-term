let stars = [];
let speed = 0.3; 
let starCount = 800;

function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < starCount; i++) {
    stars.push(new Star());
  }
  noStroke();
}

function draw() {
  background(0, 0, 20); 
  
  
  for (let s of stars) {
    s.update();
    s.show();
  }
}


class Star {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = random(-width, width);
    this.y = random(-height, height);
    this.z = random(width);  
    this.pz = this.z;        
    this.brightness = random(150, 255);
  }

  update() {
    this.z -= speed;
    if (this.z < 1) {
      this.reset(); 
      this.z = width;
      this.pz = this.z;
    }

    
    this.brightness += random(-2, 2);
    this.brightness = constrain(this.brightness, 100, 255);
  }

  show() {
    fill(this.brightness);
    let sx = map(this.x / this.z, 0, 1, 0, width / 2) + width / 2;
    let sy = map(this.y / this.z, 0, 1, 0, height / 2) + height / 2;
    let r = map(this.z, 0, width, 4, 0); 
    circle(sx, sy, r);

    let distanceToCenter = abs(sy - height / 2);
    if (distanceToCenter < height / 4) {
      fill(255, 50);
      circle(sx, sy, r * 2);
    }
  }
}
