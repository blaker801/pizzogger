"use strict";

class Animator {
  constructor() {
    this.animations = {};
    this.currentAnimation = null;
    this.currentFrame = 0;
    this.frameCounter = 0;
  }

  addAnimation(name, frames, speed = 10) {
    this.animations[name] = { frames, speed };
  }

  play(name) {
    if (this.currentAnimation !== name && this.animations[name]) {
      this.currentAnimation = name;
      this.currentFrame = 0;
      this.frameCounter = 0;
    }
  }

  stop() {
    this.currentAnimation = null;
    this.currentFrame = 0;
    this.frameCounter = 0;
  }

  update() {
    if (!this.currentAnimation) return;

    const anim = this.animations[this.currentAnimation];
    if (!anim) return;

    this.frameCounter++;
    if (this.frameCounter >= anim.speed) {
      this.currentFrame = (this.currentFrame + 1) % anim.frames.length;
      this.frameCounter = 0;
    }
  }

  getCurrentFrame() {
    if (!this.currentAnimation) return null;

    const anim = this.animations[this.currentAnimation];
    if (!anim) return null;

    return anim.frames[this.currentFrame];
  }

  reset() {
    this.currentFrame = 0;
    this.frameCounter = 0;
  }

  isPlaying() {
    return this.currentAnimation !== null;
  }
}
