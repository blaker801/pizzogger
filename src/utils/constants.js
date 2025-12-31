"use strict";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const TILE_SIZE = 40;

const GAME_STATES = {
  MENU: "menu",
  PLAYING: "playing",
  PAUSED: "paused",
  LEVEL_COMPLETE: "levelComplete",
  GAME_OVER: "gameOver"
};

const DIRECTIONS = {
  LEFT: -1,
  RIGHT: 1
};

const OBSTACLE_TYPES = {
  MOUTH: "mouth",
  HAND: "hand",
  TABLE: "table"
};

const INPUT_KEYS = {
  UP: ["arrowup", "w"],
  DOWN: ["arrowdown", "s"],
  LEFT: ["arrowleft", "a"],
  RIGHT: ["arrowright", "d"],
  PAUSE: ["escape"]
};

const COLORS = {
  BACKGROUND: "#1a1a2e",
  PRIMARY: "#ff6b35",
  ACCENT: "#f7931e",
  TEXT: "#ffffff",
  TEXT_SECONDARY: "#ffd700",
  PIZZA: "#ff6b35",
  MOUTH: "#ff1744",
  HAND: "#ffb300",
  TABLE: "#8d6e63"
};

const SPEEDS = {
  MOUTH_MIN: 100,
  MOUTH_MAX: 200,
  HAND_MIN: 120,
  HAND_MAX: 250,
  TABLE_MIN: 80,
  TABLE_MAX: 150
};

const GAME_CONFIG = {
  PIZZA_MOVE_SPEED: TILE_SIZE,
  MAX_LIVES: 3,
  INITIAL_SCORE: 0,
  POINTS_PER_ROW: 10,
  POINTS_LEVEL_COMPLETE: 100
};

const FPS_TARGET = 60;
const FRAME_TIME = 1000 / FPS_TARGET;
