"use strict";

class MouthObstacle extends GameObject {
  constructor(x, y, speed, direction = DIRECTIONS.RIGHT) {
    super(x, y, TILE_SIZE * 1.5, TILE_SIZE, spriteManager.getMouth());
    this.speed = speed;
    this.direction = direction;
  }

  update(deltaTime) {
    // Update position based on speed and direction
    this.x += (this.speed * this.direction * deltaTime) / 1000;

    // Wrap around screen
    if (this.direction > 0 && this.x > CANVAS_WIDTH) {
      this.x = -this.width;
    } else if (this.direction < 0 && this.x + this.width < 0) {
      this.x = CANVAS_WIDTH;
    }
  }

  render(ctx) {
    if (!this.sprite) return;

    renderer.save();

    // Flip sprite if moving left
    if (this.direction < 0) {
      renderer.getContext().translate(this.x + this.width, 0);
      renderer.getContext().scale(-1, 1);
      renderer.drawSprite(this.sprite, 0, this.y, this.width, this.height);
    } else {
      renderer.drawSprite(this.sprite, this.x, this.y, this.width, this.height);
    }

    renderer.restore();
  }

  reset() {
    super.reset();
    // Reset position based on direction
    if (this.direction > 0) {
      this.x = -this.width;
    } else {
      this.x = CANVAS_WIDTH;
    }
  }

  // Static factory method for creating mouth pool
  static create(x, y, speed, direction) {
    return new MouthObstacle(x, y, speed, direction);
  }
}
