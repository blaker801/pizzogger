"use strict";

class InputManager {
  constructor() {
    this.keys = {};
    this.setupEventListeners();
  }

  setupEventListeners() {
    window.addEventListener("keydown", (e) => this.handleKeyDown(e));
    window.addEventListener("keyup", (e) => this.handleKeyUp(e));
  }

  handleKeyDown(event) {
    const key = event.key.toLowerCase();
    this.keys[key] = true;
  }

  handleKeyUp(event) {
    const key = event.key.toLowerCase();
    this.keys[key] = false;
  }

  isPressed(key) {
    return this.keys[key.toLowerCase()] || false;
  }

  isKeyPressed(keys) {
    if (Array.isArray(keys)) {
      return keys.some(key => this.isPressed(key));
    }
    return this.isPressed(keys);
  }

  // Check if any of the INPUT_KEYS actions are pressed
  isMovingUp() {
    return this.isKeyPressed(INPUT_KEYS.UP);
  }

  isMovingDown() {
    return this.isKeyPressed(INPUT_KEYS.DOWN);
  }

  isMovingLeft() {
    return this.isKeyPressed(INPUT_KEYS.LEFT);
  }

  isMovingRight() {
    return this.isKeyPressed(INPUT_KEYS.RIGHT);
  }

  isPausePressed() {
    return this.isKeyPressed(INPUT_KEYS.PAUSE);
  }
}

const inputManager = new InputManager();
