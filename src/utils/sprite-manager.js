"use strict";

class SpriteManager {
  constructor() {
    this.spriteCache = {};
    this.canvasSize = TILE_SIZE;
  }

  // Generate a simple pizza slice
  getPizza() {
    const key = "pizza";
    if (this.spriteCache[key]) return this.spriteCache[key];

    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext("2d");

    // Draw pizza slice (triangle shape)
    ctx.fillStyle = COLORS.PIZZA;
    ctx.beginPath();
    ctx.moveTo(TILE_SIZE / 2, 2);
    ctx.lineTo(TILE_SIZE - 2, TILE_SIZE - 2);
    ctx.lineTo(2, TILE_SIZE - 2);
    ctx.closePath();
    ctx.fill();

    // Add cheese highlights
    ctx.fillStyle = "#ffcc00";
    ctx.beginPath();
    ctx.arc(TILE_SIZE / 2, TILE_SIZE / 2, 4, 0, Math.PI * 2);
    ctx.fill();

    this.spriteCache[key] = canvas;
    return canvas;
  }

  // Generate a mouth obstacle
  getMouth() {
    const key = "mouth";
    if (this.spriteCache[key]) return this.spriteCache[key];

    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE * 1.5;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext("2d");

    // Draw mouth shape
    ctx.fillStyle = COLORS.MOUTH;
    ctx.beginPath();
    ctx.arc(TILE_SIZE * 0.75, TILE_SIZE * 0.5, TILE_SIZE * 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Add eye
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(TILE_SIZE * 0.5, TILE_SIZE * 0.3, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.arc(TILE_SIZE * 0.5, TILE_SIZE * 0.3, 2, 0, Math.PI * 2);
    ctx.fill();

    this.spriteCache[key] = canvas;
    return canvas;
  }

  // Generate a hand obstacle
  getHand() {
    const key = "hand";
    if (this.spriteCache[key]) return this.spriteCache[key];

    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE * 1.5;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext("2d");

    // Draw hand shape
    ctx.fillStyle = COLORS.HAND;
    ctx.fillRect(TILE_SIZE * 0.2, TILE_SIZE * 0.3, TILE_SIZE, TILE_SIZE * 0.4);

    // Add fingers
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(TILE_SIZE * 0.3 + i * TILE_SIZE * 0.25, TILE_SIZE * 0.1, TILE_SIZE * 0.15, TILE_SIZE * 0.3);
    }

    this.spriteCache[key] = canvas;
    return canvas;
  }

  // Generate a table/plate platform
  getTable() {
    const key = "table";
    if (this.spriteCache[key]) return this.spriteCache[key];

    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE * 2;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext("2d");

    // Draw table/platform
    ctx.fillStyle = COLORS.TABLE;
    ctx.fillRect(0, TILE_SIZE * 0.6, TILE_SIZE * 2, TILE_SIZE * 0.4);

    // Add table details
    ctx.strokeStyle = "#6d4c41";
    ctx.lineWidth = 2;
    ctx.strokeRect(TILE_SIZE * 0.1, TILE_SIZE * 0.6, TILE_SIZE * 1.8, TILE_SIZE * 0.4);

    // Add legs
    ctx.fillRect(TILE_SIZE * 0.2, TILE_SIZE * 0.7, TILE_SIZE * 0.15, TILE_SIZE * 0.3);
    ctx.fillRect(TILE_SIZE * 1.65, TILE_SIZE * 0.7, TILE_SIZE * 0.15, TILE_SIZE * 0.3);

    this.spriteCache[key] = canvas;
    return canvas;
  }

  // Generate an incomplete pizza (goal)
  getIncompletePizza() {
    const key = "incomplete-pizza";
    if (this.spriteCache[key]) return this.spriteCache[key];

    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext("2d");

    // Draw incomplete pizza (circle with missing slice)
    ctx.fillStyle = "#ffcc00";
    ctx.beginPath();
    ctx.arc(TILE_SIZE / 2, TILE_SIZE / 2, TILE_SIZE / 2 - 2, 0.2, Math.PI * 2 - 0.2);
    ctx.lineTo(TILE_SIZE / 2, TILE_SIZE / 2);
    ctx.closePath();
    ctx.fill();

    // Add border
    ctx.strokeStyle = "#ff6b35";
    ctx.lineWidth = 2;
    ctx.stroke();

    this.spriteCache[key] = canvas;
    return canvas;
  }

  // Get all cached sprites (for memory management)
  getAllSprites() {
    return Object.values(this.spriteCache);
  }

  // Clear sprite cache if needed
  clearCache() {
    this.spriteCache = {};
  }
}

const spriteManager = new SpriteManager();
