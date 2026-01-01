"use strict";

class GameObject {
  constructor(x, y, width, height, sprite) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.vx = 0;
    this.vy = 0;
    this.sprite = sprite;
    this.active = true;
  }

  update(deltaTime) {
    // Override in subclasses
  }

  render(ctx) {
    // Override in subclasses
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }

  // Check if this object is within bounds
  isInBounds() {
    return this.x >= 0 && this.x + this.width <= CANVAS_WIDTH &&
           this.y >= 0 && this.y + this.height <= CANVAS_HEIGHT;
  }

  // Reset object to starting state
  reset() {
    this.active = true;
  }

  // Deactivate object
  deactivate() {
    this.active = false;
  }
}
