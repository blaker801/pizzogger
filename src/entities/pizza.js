"use strict";

class Pizza extends GameObject {
  constructor(x, y) {
    super(x, y, TILE_SIZE, TILE_SIZE, spriteManager.getPizza());
    this.moveSpeed = GAME_CONFIG.PIZZA_MOVE_SPEED;
    this.canMove = true;
    this.lastMoveTime = 0;
    this.moveCooldown = 100; // ms between moves
  }

  update(deltaTime) {
    const now = Date.now();

    // Check if enough time has passed since last move
    if (now - this.lastMoveTime < this.moveCooldown) {
      return;
    }

    let moved = false;

    if (inputManager.isMovingUp()) {
      this.y = Math.max(0, this.y - this.moveSpeed);
      moved = true;
    } else if (inputManager.isMovingDown()) {
      this.y = Math.min(CANVAS_HEIGHT - this.height, this.y + this.moveSpeed);
      moved = true;
    }

    if (inputManager.isMovingLeft()) {
      this.x = Math.max(0, this.x - this.moveSpeed);
      moved = true;
    } else if (inputManager.isMovingRight()) {
      this.x = Math.min(CANVAS_WIDTH - this.width, this.x + this.moveSpeed);
      moved = true;
    }

    if (moved) {
      this.lastMoveTime = now;
    }
  }

  render(ctx) {
    if (this.sprite) {
      renderer.drawSprite(this.sprite, this.x, this.y, this.width, this.height);
    }
  }

  reset() {
    super.reset();
    this.x = CANVAS_WIDTH / 2 - this.width / 2;
    this.y = CANVAS_HEIGHT - this.height - 20;
    this.lastMoveTime = 0;
  }

  // Check if pizza reached the goal (top)
  hasReachedGoal() {
    return this.y <= TILE_SIZE;
  }
}
