"use strict";

class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.setupPixelPerfectRendering();
  }

  setupPixelPerfectRendering() {
    // Disable image smoothing for retro pixel-art look
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.imageSmoothingQuality = "low";
  }

  clear() {
    this.ctx.fillStyle = COLORS.BACKGROUND;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawSprite(sprite, x, y, width, height) {
    if (!sprite) return;
    this.ctx.drawImage(sprite, Math.floor(x), Math.floor(y), width, height);
  }

  drawRect(x, y, width, height, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(Math.floor(x), Math.floor(y), width, height);
  }

  drawText(text, x, y, color = COLORS.TEXT, size = 16, font = "Arial") {
    this.ctx.fillStyle = color;
    this.ctx.font = `${size}px ${font}`;
    this.ctx.textAlign = "left";
    this.ctx.fillText(text, Math.floor(x), Math.floor(y));
  }

  drawTextCentered(text, x, y, color = COLORS.TEXT, size = 16, font = "Arial") {
    this.ctx.fillStyle = color;
    this.ctx.font = `${size}px ${font}`;
    this.ctx.textAlign = "center";
    this.ctx.fillText(text, Math.floor(x), Math.floor(y));
  }

  drawTextRight(text, x, y, color = COLORS.TEXT, size = 16, font = "Arial") {
    this.ctx.fillStyle = color;
    this.ctx.font = `${size}px ${font}`;
    this.ctx.textAlign = "right";
    this.ctx.fillText(text, Math.floor(x), Math.floor(y));
  }

  drawBox(x, y, width, height, color, borderColor = null, borderWidth = 1) {
    this.drawRect(x, y, width, height, color);

    if (borderColor) {
      this.ctx.strokeStyle = borderColor;
      this.ctx.lineWidth = borderWidth;
      this.ctx.strokeRect(Math.floor(x), Math.floor(y), width, height);
    }
  }

  drawLine(x1, y1, x2, y2, color = COLORS.TEXT, width = 1) {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = width;
    this.ctx.beginPath();
    this.ctx.moveTo(Math.floor(x1), Math.floor(y1));
    this.ctx.lineTo(Math.floor(x2), Math.floor(y2));
    this.ctx.stroke();
  }

  // Get context for advanced drawing operations
  getContext() {
    return this.ctx;
  }

  // Save and restore canvas state
  save() {
    this.ctx.save();
  }

  restore() {
    this.ctx.restore();
  }
}

const renderer = new Renderer(document.getElementById("game-canvas"));
