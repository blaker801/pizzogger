"use strict";

class LevelGenerator {
  static generate(levelData) {
    const obstacles = [];
    const rowHeight = CANVAS_HEIGHT / levelData.rows.length;

    levelData.rows.forEach((row, index) => {
      const y = index * rowHeight;

      if (row.type === "mouth") {
        for (let i = 0; i < row.count; i++) {
          const spacing = CANVAS_WIDTH / row.count;
          const x = i * spacing;
          obstacles.push(new MouthObstacle(x, y, row.speed, row.dir));
        }
      } else if (row.type === "hand") {
        for (let i = 0; i < row.count; i++) {
          const spacing = CANVAS_WIDTH / row.count;
          const x = i * spacing;
          obstacles.push(new HandObstacle(x, y, row.speed, row.dir));
        }
      } else if (row.type === "table") {
        for (let i = 0; i < row.count; i++) {
          const spacing = CANVAS_WIDTH / row.count;
          const x = i * spacing;
          obstacles.push(new TablePlatform(x, y, row.speed, row.dir));
        }
      }
    });

    return obstacles;
  }

  // Get level by number
  static getLevel(levelNumber) {
    const index = levelNumber - 1;
    if (index >= 0 && index < LEVELS.length) {
      return LEVELS[index];
    }
    // Loop back to level 1 if exceeded
    return LEVELS[0];
  }

  // Get total number of levels
  static getTotalLevels() {
    return LEVELS.length;
  }

  // Get goal position for a level (top row)
  static getGoalBounds() {
    return {
      x: 0,
      y: 0,
      width: CANVAS_WIDTH,
      height: TILE_SIZE * 1.5
    };
  }

  // Get safe rows for visual feedback
  static getSafeRows(levelData) {
    const safeRows = [];
    const rowHeight = CANVAS_HEIGHT / levelData.rows.length;

    levelData.rows.forEach((row, index) => {
      if (row.type === "safe" || row.type === "goal" || row.type === "start") {
        safeRows.push({
          y: index * rowHeight,
          height: rowHeight,
          type: row.type
        });
      }
    });

    return safeRows;
  }
}
