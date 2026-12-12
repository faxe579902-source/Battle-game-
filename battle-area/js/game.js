
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;

const keys = {};

const player = {
  x: 100,
  y: 300,
  width: 34,
  height: 52,
  speed: 4,
  velocityY: 0,
  jumping: false,
  facing: 1,
  health: 100
};

const gravity = 0.65;
const ground = 370;

function drawArena() {
  // Langit arena
  ctx.fillStyle = "#131e32";
  ctx.fillRect(0, 0, 800, 450);

  // Lampu gedung
  ctx.fillStyle = "#203d59";

  for (let i = 0; i < 12; i++) {
    const x = i * 75;
    ctx.fillRect(x, 100, 45, 250);

    ctx.fillStyle = "#40c9e8";
    ctx.fillRect(x + 12, 125, 6, 6);
    ctx.fillRect(x + 27, 125, 6, 6);
    ctx.fillStyle = "#203d59";
  }

  // Garis lampu arena
  ctx.fillStyle = "#167c9b";
  ctx.fillRect(0, 350, 800, 4);

  // Lantai
  ctx.fillStyle = "#28364a";
  ctx.fillRect(0, ground, 800, 80);

  // Garis lantai
  ctx.strokeStyle = "#40546d";
  ctx.lineWidth = 2;

  for (let x = 0; x < 800; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, ground);
    ctx.lineTo(x - 20, 450);
    ctx.stroke();
  }
}

function drawPlayer() {
  const x = Math.round(player.x);
  const y = Math.round(player.y);

  // Bayangan
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(x - 5, ground + 2, 44, 7);

  // Kaki
  ctx.fillStyle = "#263b62";
  ctx.fillRect(x + 4, y + 39, 10, 13);
  ctx.fillRect(x + 21, y + 39, 10, 13);

  // Sepatu
  ctx.fillStyle = "#52d8ee";
  ctx.fillRect(x + 2, y + 48, 14, 5);
  ctx.fillRect(x + 20, y + 48, 14, 5);

  // Badan
  ctx.fillStyle = "#256d9d";
  ctx.fillRect(x + 3, y + 17, 29, 25);

  // Armor
  ctx.fillStyle = "#43c9e5";
  ctx.fillRect(x + 8, y + 21, 19, 15);

  // Kepala
  ctx.fillStyle = "#f0c7a0";
  ctx.fillRect(x + 7, y + 2, 22, 19);

  // Rambut / helm
  ctx.fillStyle = "#17243a";
  ctx.fillRect(x + 5, y, 25, 7);

  // Mata mengikuti arah
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(
    player.facing === 1 ? x + 23 : x + 7,
    y + 9,
    5,
    4
  );

  // Tangan
  ctx.fillStyle = "#e4b48e";
  ctx.fillRect(x - 2, y + 23, 7, 15);
  ctx.fillRect(x + 29, y + 23, 7, 15);
}

function updatePlayer() {
  if (keys.left) {
    player.x -= player.speed;
    player.facing = -1;
  }

  if (keys.right) {
    player.x += player.speed;
    player.facing = 1;
  }

  // Gravitasi
  player.velocityY += gravity;
  player.y += player.velocityY;

  // Lantai
  if (player.y + player.height >= ground) {
    player.y = ground - player.height;
    player.velocityY = 0;
    player.jumping = false;
  }

  // Batas arena
  player.x = Math.max(
    0,
    Math.min(800 - player.width, player.x)
  );
}

function jump() {
  if (!player.jumping) {
    player.velocityY = -13;
    player.jumping = true;
  }
}

function gameLoop() {
  updatePlayer();

  drawArena();
  drawPlayer();

  requestAnimationFrame(gameLoop);
}

// Keyboard PC
window.addEventListener("keydown", (e) => {
  if (
    ["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)
  ) {
    e.preventDefault();
  }

  if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
    keys.left = true;
  }

  if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
    keys.right = true;
  }

  if (
    e.key === "ArrowUp" ||
    e.key.toLowerCase() === "w" ||
    e.key === " "
  ) {
    jump();
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
    keys.left = false;
  }

  if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
    keys.right = false;
  }
});

// Tombol Android
function bindButton(id, action, release) {
  const button = document.getElementById(id);

  button.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    action();
  });

  button.addEventListener("pointerup", (e) => {
    e.preventDefault();
    if (release) release();
  });

  button.addEventListener("pointercancel", () => {
    if (release) release();
  });
}

bindButton("leftBtn", () => keys.left = true, () => keys.left = false);
bindButton("rightBtn", () => keys.right = true, () => keys.right = false);
bindButton("jumpBtn", jump);

gameLoop();
