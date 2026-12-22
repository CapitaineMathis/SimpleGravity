function setup() {
    createCanvas(400, 300);

    pos = createVector(150, 150);
    vel = p5.Vector.fromAngle(radians(90), 10); // Direction et longueur du vecteur
}

function draw() {
    background(200);

    pos.add(vel);

    if (pos.y < 0) {
        pos.y = 300;
    } else if (pos.y > 300) {
        pos.y = 0;
    }
    


    fill(50, 120, 220);
    noStroke();
    circle(pos.x, pos.y, 40);

    vectorDraw(pos.x, pos.y, vel.heading(), vel.mag() * 5);
}



function vectorDraw(originX, originY, dir, dist) {
  let headSize = 12;

  if (dist < 0) {
    dir += PI;
    dist = abs(dist);
  }

  push();
  translate(originX, originY);
  rotate(dir);

  stroke(220, 50, 50);
  strokeWeight(3);
  if (dist > headSize) {
    line(0, 0, dist - headSize, 0);
  }

  fill(220, 50, 50);
  noStroke();
  triangle(dist, 0, dist - headSize, -headSize / 2, dist - headSize, headSize / 2);
  pop();
}