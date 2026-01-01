"use strict";

// Game instance
let game = null;

// Initialize game when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initializeGame();
});

function initializeGame() {
  // Initialize global managers
  renderer = new Renderer(document.getElementById("game-canvas"));
  inputManager = new InputManager();
  audioManager = new AudioManager();
  collisionSystem = new CollisionSystem();
  collisionSystem.initializeSpatialGrid();

  // Create and start the game engine
  game = new GameEngine();

  // Add click listener for mobile/touch support
  document.addEventListener("click", () => {
    if (game.state === GAME_STATES.MENU) {
      game.setState(GAME_STATES.PLAYING);
    }
  });

  // Start the game
  game.start();

  console.log("Pizza Frogger initialized!");
  console.log("Controls: Arrow Keys or WASD to move, ESC to pause");
}

// Prevent context menu on canvas (optional)
document.getElementById("game-canvas").addEventListener("contextmenu", (e) => {
  e.preventDefault();
});

// Handle visibility changes (pause when tab is hidden)
document.addEventListener("visibilitychange", () => {
  if (game && game.state === GAME_STATES.PLAYING) {
    if (document.hidden) {
      game.setState(GAME_STATES.PAUSED);
    } else {
      game.setState(GAME_STATES.PLAYING);
    }
  }
});
