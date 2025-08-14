const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Player
const player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 60,
    width: 50,
    height: 50,
    color: 'blue',
    speed: 5,
    dx: 0
};

// Obstacles
let obstacles = [];
const obstacleWidth = 50;
const obstacleHeight = 50;
const obstacleColor = 'red';
const obstacleSpeed = 3;
let obstacleSpawnTimer = 0;

// Score
let score = 0;
let gameOver = false;

// --- Drawing ---
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacles() {
    ctx.fillStyle = obstacleColor;
    obstacles.forEach(obstacle => {
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
}

function drawScore() {
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 10, 30);
}

// --- Game Logic ---
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function updatePlayerPosition() {
    player.x += player.dx;

    // Boundary detection
    if (player.x < 0) {
        player.x = 0;
    }
    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }
}

function updateObstacles() {
    // Move existing obstacles
    obstacles.forEach(obstacle => {
        obstacle.y += obstacleSpeed;
    });

    // Remove obstacles that are off-screen
    obstacles = obstacles.filter(obstacle => obstacle.y < canvas.height);

    // Spawn new obstacles
    obstacleSpawnTimer++;
    if (obstacleSpawnTimer > 100) { // Spawn every 100 frames
        const x = Math.random() * (canvas.width - obstacleWidth);
        obstacles.push({ x: x, y: -obstacleHeight, width: obstacleWidth, height: obstacleHeight });
        obstacleSpawnTimer = 0;
    }
}

function checkCollision() {
    obstacles.forEach(obstacle => {
        if (
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y
        ) {
            gameOver = true;
        }
    });
}

function updateScore() {
    if (!gameOver) {
        score++;
    }
}

function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = 'black';
        ctx.font = '50px Arial';
        ctx.fillText('GAME OVER', canvas.width / 2 - 150, canvas.height / 2);
        ctx.font = '20px Arial';
        ctx.fillText(`Final Score: ${score}`, canvas.width / 2 - 70, canvas.height / 2 + 40);
        ctx.fillText('Press R to Restart', canvas.width / 2 - 80, canvas.height / 2 + 80);
        return;
    }

    clearCanvas();
    drawPlayer();
    drawObstacles();
    drawScore();

    updatePlayerPosition();
    updateObstacles();
    checkCollision();
    updateScore();

    requestAnimationFrame(gameLoop);
}

// --- Input Handling ---
function movePlayer(e) {
    if (e.key === 'ArrowRight' || e.key === 'd') {
        player.dx = player.speed;
    } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        player.dx = -player.speed;
    }
}

function stopPlayer(e) {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'ArrowLeft' || e.key === 'a') {
        player.dx = 0;
    }
}

function restartGame(e) {
    if (gameOver && e.key === 'r') {
        player.x = canvas.width / 2 - 25;
        player.y = canvas.height - 60;
        obstacles = [];
        score = 0;
        gameOver = false;
        gameLoop();
    }
}

document.addEventListener('keydown', movePlayer);
document.addEventListener('keyup', stopPlayer);
document.addEventListener('keydown', restartGame);

// Start the game
gameLoop();
