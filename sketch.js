let x, y, d, r, g, b, xDir, yDir;

function setup() {
  createCanvas(windowWidth, windowHeight);

  x = width / 2;
  y = height / 2;
  d = random(30,100);

  // give it some motion
  xDir = random(-1,1);
  yDir = random(-1.1);

  speed = 2.5;

  r = 242; g = 193; b = 58;
}
let red = 0;

function draw() {

  red+=50;
  if(red>255)
  {
    red=0;

  }
  background(9, 105, 157,10);

  

  fill(red, g, b);
  noStroke();


for (let i = 0; i < 10; i++) {
      circle(x, y, d-i/1);
  }

  for(let i=0; i<100; i++){
    circle(random(0,windowWidth),random(windowHeight),10);
  }


  // bounce off walls using radius
  const rads = d / 2;
  if (x >= width - rads || x <= rads) xDir = -xDir;
  if (y >= height - rads || y <= rads) yDir = -yDir;

  // move
  x += xDir*speed;
  y += yDir*speed;
}
