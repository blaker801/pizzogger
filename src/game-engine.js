"use strict";

class GameEngine {
  constructor() {
    this.canvas = document.getElementById("game-canvas");
    this.state = GAME_STATES.MENU;
    this.level = 1;
    this.score = GAME_CONFIG.INITIAL_SCORE;
    this.lives = GAME_CONFIG.MAX_LIVES;

    this.pizza = null;
    this.obstacles = [];
    this.currentLevelData = null;

    this.lastFrameTime = 0;
    this.deltaTime = 0;
    this.fpsCounter = 0;
    this.frameCount = 0;

    this.pausePressedLastFrame = false;

    // Bind methods
    this.gameLoop = this.gameLoop.bind(this);
  }

  setState(newState) {
    if (this.state === newState) return;

    // Exit current state
    const exitMethod = `exit_${this.state}`;
    if (typeof this[exitMethod] === "function") {
      this[exitMethod]();
    }

    // Enter new state
    this.state = newState;
    const enterMethod = `enter_${this.state}`;
    if (typeof this[enterMethod] === "function") {
      this[enterMethod]();
    }
  }

  // State machine methods
  enter_menu() {
    this.level = 1;
    this.score = GAME_CONFIG.INITIAL_SCORE;
    this.lives = GAME_CONFIG.MAX_LIVES;
    this.updateUI();
  }

  exit_menu() {}

  enter_playing() {
    this.loadLevel(this.level);
    this.updateUI();
  }

  exit_playing() {}

  enter_paused() {
    this.updateStatusMessage("PAUSED - Press ESC to Resume");
  }

  exit_paused() {
    this.clearStatusMessage();
  }

  enter_levelComplete() {
    this.score += GAME_CONFIG.POINTS_LEVEL_COMPLETE;
    audioManager.playCompleteSound();
    this.updateStatusMessage("LEVEL COMPLETE! Press SPACE for next level");
    setTimeout(() => {
      if (this.state === GAME_STATES.LEVEL_COMPLETE) {
        this.nextLevel();
      }
    }, 2000);
  }

  exit_levelComplete() {}

  enter_gameOver() {
    audioManager.playGameOverSound();
    this.updateStatusMessage("GAME OVER! Press SPACE to return to menu");
  }

  exit_gameOver() {}

  loadLevel(levelNumber) {
    this.level = levelNumber;
    this.currentLevelData = LevelGenerator.getLevel(levelNumber);

    // Create pizza
    this.pizza = new Pizza(
      CANVAS_WIDTH / 2 - TILE_SIZE / 2,
      CANVAS_HEIGHT - TILE_SIZE - 20
    );

    // Generate obstacles
    this.obstacles = LevelGenerator.generate(this.currentLevelData);

    this.updateUI();
  }

  nextLevel() {
    this.level++;
    if (this.level > LevelGenerator.getTotalLevels()) {
      this.level = 1; // Loop back
    }
    this.setState(GAME_STATES.PLAYING);
  }

  resetLevel() {
    this.loadLevel(this.level);
    this.setState(GAME_STATES.PLAYING);
  }

  update(deltaTime) {
    if (this.state !== GAME_STATES.PLAYING) return;

    // Update pizza
    this.pizza.update(deltaTime);

    // Update obstacles
    this.obstacles.forEach(obstacle => {
      if (obstacle.active) {
        obstacle.update(deltaTime);
      }
    });

    // Check collisions with obstacles
    const collisions = collisionSystem.checkCollisions(this.pizza, this.obstacles);
    if (collisions.length > 0) {
      this.onCollision(collisions[0]);
      return;
    }

    // Check boundaries
    if (collisionSystem.checkBoundaries(this.pizza)) {
      this.onBoundaryViolation();
      return;
    }

    // Check goal collision
    const goalBounds = LevelGenerator.getGoalBounds();
    if (collisionSystem.checkGoalCollision(this.pizza, goalBounds)) {
      this.onGoalReached();
      return;
    }

    // Update score based on height
    const pizzaRow = Math.floor(this.pizza.y / TILE_SIZE);
    const totalRows = Math.floor(CANVAS_HEIGHT / TILE_SIZE);
    const rowsClimbed = Math.max(0, totalRows - pizzaRow);
    this.score = GAME_CONFIG.INITIAL_SCORE + rowsClimbed * GAME_CONFIG.POINTS_PER_ROW;
    this.updateUI();
  }

  onCollision(obstacle) {
    audioManager.playCollisionSound();
    this.lives--;
    this.updateUI();

    if (this.lives <= 0) {
      this.setState(GAME_STATES.GAME_OVER);
    } else {
      this.resetLevel();
    }
  }

  onBoundaryViolation() {
    audioManager.playCollisionSound();
    this.lives--;
    this.updateUI();

    if (this.lives <= 0) {
      this.setState(GAME_STATES.GAME_OVER);
    } else {
      this.resetLevel();
    }
  }

  onGoalReached() {
    audioManager.playCompleteSound();
    this.setState(GAME_STATES.LEVEL_COMPLETE);
  }

  render() {
    renderer.clear();

    // Show menu screen
    if (this.state === GAME_STATES.MENU) {
      renderer.drawTextCentered(
        "PIZZA FROGGER",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 - 80,
        COLORS.PRIMARY,
        50,
        "Arial"
      );
      renderer.drawTextCentered(
        "Navigate the pizza to the goal",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 - 20,
        COLORS.TEXT_SECONDARY,
        20,
        "Arial"
      );
      renderer.drawTextCentered(
        "Avoid mouths and hands!",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 15,
        COLORS.TEXT_SECONDARY,
        20,
        "Arial"
      );
      renderer.drawTextCentered(
        "Press SPACE or Click to Start",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 80,
        COLORS.PRIMARY,
        24,
        "Arial"
      );
      return;
    }

    // Only render game elements if currentLevelData exists
    if (this.currentLevelData) {
      // Draw safe zone guides
      const safeRows = LevelGenerator.getSafeRows(this.currentLevelData);
      safeRows.forEach(row => {
        if (row.type === "goal") {
          renderer.drawRect(0, row.y, CANVAS_WIDTH, row.height, "#4CAF50");
        }
      });

      // Draw obstacles
      this.obstacles.forEach(obstacle => {
        if (obstacle.active) {
          obstacle.render(renderer.getContext());
        }
      });

      // Draw pizza
      if (this.pizza) {
        this.pizza.render(renderer.getContext());
      }
    }

    // Draw UI overlay
    this.renderUI();
  }

  renderUI() {
    // Game state messages are handled by updateStatusMessage
    if (this.state === GAME_STATES.PAUSED) {
      renderer.drawTextCentered(
        "PAUSED",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 - 30,
        COLORS.PRIMARY,
        40,
        "Arial"
      );
      renderer.drawTextCentered(
        "Press ESC to Resume",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 30,
        COLORS.TEXT_SECONDARY,
        20,
        "Arial"
      );
    } else if (this.state === GAME_STATES.GAME_OVER) {
      renderer.drawTextCentered(
        "GAME OVER",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 - 40,
        COLORS.PRIMARY,
        50,
        "Arial"
      );
      renderer.drawTextCentered(
        `Final Score: ${this.score}`,
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 20,
        COLORS.TEXT_SECONDARY,
        24,
        "Arial"
      );
    } else if (this.state === GAME_STATES.LEVEL_COMPLETE) {
      renderer.drawTextCentered(
        "LEVEL COMPLETE!",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 - 40,
        "#4CAF50",
        40,
        "Arial"
      );
      renderer.drawTextCentered(
        `Level: ${this.level} Score: ${this.score}`,
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 20,
        COLORS.TEXT_SECONDARY,
        20,
        "Arial"
      );
    }
  }

  handleInput() {
    // Handle pause toggle
    if (inputManager.isPausePressed()) {
      if (!this.pausePressedLastFrame) {
        if (this.state === GAME_STATES.PLAYING) {
          this.setState(GAME_STATES.PAUSED);
        } else if (this.state === GAME_STATES.PAUSED) {
          this.setState(GAME_STATES.PLAYING);
        }
      }
      this.pausePressedLastFrame = true;
    } else {
      this.pausePressedLastFrame = false;
    }

    // Handle space for menu/game over transitions
    if (inputManager.isPressed(" ")) {
      if (this.state === GAME_STATES.MENU || this.state === GAME_STATES.GAME_OVER) {
        this.setState(GAME_STATES.PLAYING);
      } else if (this.state === GAME_STATES.LEVEL_COMPLETE) {
        this.nextLevel();
      }
    }
  }

  updateUI() {
    const scoreEl = document.getElementById("score");
    const livesEl = document.getElementById("lives");
    const levelEl = document.getElementById("level");

    if (scoreEl) scoreEl.textContent = `Score: ${Math.floor(this.score)}`;
    if (livesEl) livesEl.textContent = `Lives: ${this.lives}`;
    if (levelEl) levelEl.textContent = `Level: ${this.level}`;
  }

  updateStatusMessage(message) {
    const statusEl = document.getElementById("status-message");
    if (statusEl) {
      statusEl.textContent = message;
    }
  }

  clearStatusMessage() {
    const statusEl = document.getElementById("status-message");
    if (statusEl) {
      statusEl.textContent = "";
    }
  }

  gameLoop(timestamp) {
    // Calculate delta time
    if (this.lastFrameTime === 0) {
      this.lastFrameTime = timestamp;
    }
    this.deltaTime = timestamp - this.lastFrameTime;
    this.lastFrameTime = timestamp;

    // Cap delta time to prevent large jumps
    this.deltaTime = Math.min(this.deltaTime, 50);

    // Handle input
    this.handleInput();

    // Update
    this.update(this.deltaTime);

    // Render
    this.render();

    // FPS tracking (development)
    this.frameCount++;
    this.fpsCounter += this.deltaTime;
    if (this.fpsCounter >= 1000) {
      // console.log(`FPS: ${this.frameCount}`);
      this.frameCount = 0;
      this.fpsCounter = 0;
    }

    // Continue loop
    requestAnimationFrame(this.gameLoop);
  }

  start() {
    this.setState(GAME_STATES.MENU);
    this.updateStatusMessage("Press SPACE or click to start");
    requestAnimationFrame(this.gameLoop);
  }
}
