"use strict";

class CollisionSystem {
  constructor() {
    this.spatialGrid = null;
    this.gridCellSize = TILE_SIZE * 2;
  }

  initializeSpatialGrid() {
    this.spatialGrid = new Map();
  }

  checkAABBCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
  }

  checkCollisions(pizza, obstacles) {
    const pizzaBounds = pizza.getBounds();
    const collisions = [];

    obstacles.forEach(obstacle => {
      if (!obstacle.active) return;

      const obstacleBounds = obstacle.getBounds();
      if (this.checkAABBCollision(pizzaBounds, obstacleBounds)) {
        collisions.push(obstacle);
      }
    });

    return collisions;
  }

  checkBoundaries(pizza) {
    // Check if pizza is out of bounds
    return pizza.x < 0 ||
           pizza.x + pizza.width > CANVAS_WIDTH ||
           pizza.y < 0 ||
           pizza.y + pizza.height > CANVAS_HEIGHT;
  }

  checkGoalCollision(pizza, goalBounds) {
    return this.checkAABBCollision(pizza.getBounds(), goalBounds);
  }

  // Clear spatial grid for next frame
  clearGrid() {
    if (this.spatialGrid) {
      this.spatialGrid.clear();
    }
  }

  // Add entity to spatial grid
  addToGrid(entity) {
    if (!this.spatialGrid) return;

    const cellX = Math.floor(entity.x / this.gridCellSize);
    const cellY = Math.floor(entity.y / this.gridCellSize);
    const key = `${cellX},${cellY}`;

    if (!this.spatialGrid.has(key)) {
      this.spatialGrid.set(key, []);
    }
    this.spatialGrid.get(key).push(entity);
  }

  // Get nearby entities from grid
  getNearby(entity) {
    if (!this.spatialGrid) return [];

    const cellX = Math.floor(entity.x / this.gridCellSize);
    const cellY = Math.floor(entity.y / this.gridCellSize);
    const nearby = [];

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const key = `${cellX + dx},${cellY + dy}`;
        if (this.spatialGrid.has(key)) {
          nearby.push(...this.spatialGrid.get(key));
        }
      }
    }

    return nearby;
  }
}

const collisionSystem = new CollisionSystem();
collisionSystem.initializeSpatialGrid();
