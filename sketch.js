let isOn = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
}

function draw() {
  background(30);
  drawConsole();
  drawController();

  if (isOn) {
    drawHomeScreen();
  } else {
    fill(255);
    textSize(18);
    text("Tap the PS Button to Power On", width / 2, height - 40);
  }
}

function drawConsole() {
  fill(50);
  rect(width - 100, height / 2, 80, 250, 20);
  fill(0);
  textSize(14);
  text("PS4", width - 100, height / 2);
}

function drawController() {
  fill(40);
  rect(width / 2, height * 0.65, 300, 150, 50);

  // D-Pad
  fill(100);
  ellipse(width / 2 - 90, height * 0.62, 30);
  ellipse(width / 2 - 90, height * 0.68, 30);
  ellipse(width / 2 - 120, height * 0.65, 30);
  ellipse(width / 2 - 60, height * 0.65, 30);

  // Shape Buttons
  fill(255, 0, 0); // Circle
  ellipse(width / 2 + 80, height * 0.62, 30);

  fill(0, 255, 0); // Triangle
  triangle(width / 2 + 110, height * 0.58, width / 2 + 100, height * 0.62, width / 2 + 120, height * 0.62);

  fill(0, 0, 255); // Square
  rect(width / 2 + 80, height * 0.68, 25, 25);

  fill(255, 0, 255); // X
  line(width / 2 + 100, height * 0.68, width / 2 + 115, height * 0.83);
  line(width / 2 + 115, height * 0.68, width / 2 + 100, height * 0.83);

  // PS Button
  fill(isOn ? "lightblue" : 150);
  ellipse(width / 2, height * 0.75, 40);
  fill(0);
  textSize(14);
  text("PS", width / 2, height * 0.75);
}

function drawHomeScreen() {
  fill(20, 20, 80, 200);
  rect(width / 2, height / 2, width, height);

  let iconSize = 80;
  let spacing = 40;
  let startX = width / 2 - (iconSize * 1.5 + spacing);
  let y = height / 3;

  fill(255);
  rect(startX, y, iconSize, iconSize, 10);
  rect(startX + iconSize + spacing, y, iconSize, iconSize, 10);
  rect(startX + (iconSize + spacing) * 2, y, iconSize, iconSize, 10);

  textSize(16);
  fill(255);
  text("Game 1", startX, y + 70);
  text("Game 2", startX + iconSize + spacing, y + 70);
  text("Settings", startX + (iconSize + spacing) * 2, y + 70);
}

function touchStarted() {
  let psX = width / 2;
  let psY = height * 0.75;
  let d = dist(touchX, touchY, psX, psY);
  if (d < 25) {
    isOn = !isOn;
  }
  return false;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
