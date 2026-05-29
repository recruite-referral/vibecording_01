const gameArea = document.getElementById("game-area");
const paddle = document.getElementById("paddle");

const gameWidth = gameArea.clientWidth;
const paddleWidth = paddle.clientWidth;
const paddleSpeed = 7;

let paddleX = (gameWidth - paddleWidth) / 2;
let isLeftKeyPressed = false;
let isRightKeyPressed = false;

function updatePaddlePosition() {
  paddle.style.left = `${paddleX}px`;
}

function movePaddle() {
  if (isLeftKeyPressed) {
    paddleX -= paddleSpeed;
  }

  if (isRightKeyPressed) {
    paddleX += paddleSpeed;
  }

  if (paddleX < 0) {
    paddleX = 0;
  }

  if (paddleX > gameWidth - paddleWidth) {
    paddleX = gameWidth - paddleWidth;
  }

  updatePaddlePosition();
  requestAnimationFrame(movePaddle);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    isLeftKeyPressed = true;
  }

  if (event.key === "ArrowRight") {
    isRightKeyPressed = true;
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft") {
    isLeftKeyPressed = false;
  }

  if (event.key === "ArrowRight") {
    isRightKeyPressed = false;
  }
});

updatePaddlePosition();
movePaddle();
