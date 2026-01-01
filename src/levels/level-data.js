"use strict";

const LEVELS = [
  {
    number: 1,
    name: "Pizza Parlor Entrance",
    rows: [
      { type: "goal", y: 0 },
      { type: "safe", y: TILE_SIZE },
      { type: "mouth", speed: 120, dir: DIRECTIONS.RIGHT, count: 2 },
      { type: "safe", y: TILE_SIZE },
      { type: "table", speed: 100, dir: DIRECTIONS.LEFT, count: 2 },
      { type: "safe", y: TILE_SIZE },
      { type: "hand", speed: 140, dir: DIRECTIONS.RIGHT, count: 1 },
      { type: "safe", y: TILE_SIZE },
      { type: "start", y: 0 }
    ]
  },
  {
    number: 2,
    name: "Kitchen Chaos",
    rows: [
      { type: "goal", y: 0 },
      { type: "safe", y: TILE_SIZE },
      { type: "mouth", speed: 140, dir: DIRECTIONS.LEFT, count: 2 },
      { type: "hand", speed: 160, dir: DIRECTIONS.RIGHT, count: 2 },
      { type: "table", speed: 120, dir: DIRECTIONS.LEFT, count: 2 },
      { type: "mouth", speed: 130, dir: DIRECTIONS.RIGHT, count: 1 },
      { type: "safe", y: TILE_SIZE },
      { type: "table", speed: 100, dir: DIRECTIONS.RIGHT, count: 2 },
      { type: "start", y: 0 }
    ]
  },
  {
    number: 3,
    name: "Delivery Dash",
    rows: [
      { type: "goal", y: 0 },
      { type: "hand", speed: 180, dir: DIRECTIONS.LEFT, count: 2 },
      { type: "mouth", speed: 150, dir: DIRECTIONS.RIGHT, count: 2 },
      { type: "safe", y: TILE_SIZE },
      { type: "table", speed: 140, dir: DIRECTIONS.LEFT, count: 2 },
      { type: "hand", speed: 170, dir: DIRECTIONS.RIGHT, count: 1 },
      { type: "mouth", speed: 160, dir: DIRECTIONS.LEFT, count: 2 },
      { type: "table", speed: 110, dir: DIRECTIONS.RIGHT, count: 2 },
      { type: "start", y: 0 }
    ]
  }
];
