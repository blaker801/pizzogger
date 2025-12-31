# AI CODING AGENT GUIDELINES
## Pizza Frogger - Browser Retro Arcade Game

---

## PROJECT OVERVIEW

**Game Title**: Pizza Frogger  
**Concept**: A Frogger-inspired arcade game set in a pizza parlor where the player controls a pizza slice navigating obstacles to complete incomplete pizzas.  
**Platform**: Browser (WebGL/HTML5/Canvas)  
**Tech Stack**: JavaScript, WebGL, HTML5, CSS3, Web Audio API  
**Target Performance**: 60 FPS  
**Art Style**: Retro pixel-art arcade aesthetic  

### Core Gameplay
- **Player**: A slice of pizza moving upward across the screen
- **Objective**: Navigate from bottom to top, avoiding obstacles and reaching incomplete pizzas to make them whole
- **Obstacles**: 
  - Hungry mouths (moving horizontally, trying to eat the pizza)
  - Grabbing hands (moving horizontally, trying to grab the pizza)
  - Tables and plates (moving obstacles similar to logs/turtles in Frogger)
- **Win Condition**: Reach incomplete pizza at the top
- **Lose Condition**: Collide with any obstacle or fall off screen

---

## CODING PRINCIPLES

### Language & Syntax Standards

**Language Choice**:
- Use **vanilla JavaScript** (no TypeScript required for this project)
- Modern ES6+ features: arrow functions, const/let, destructuring, template literals, async/await
- Strict mode enabled at top of each file: `"use strict";`

**Code Style**:
- **Indentation**: 2 spaces (no tabs)
- **Line Length**: Soft limit 100 chars, hard limit 120 chars
- **Semicolons**: Required at end of statements
- **Quotes**: Double quotes for strings (`"hello"`) except JSDoc
- **Equality**: Always use `===` and `!==` (never `==` or `!=`)
- **Comments**: Meaningful, explain WHY not WHAT
  ```javascript
  // Good: Explains the purpose
  // Separate mouth obstacle from pizza by half tile width to prevent clipping
  const MOUTH_COLLISION_OFFSET = TILE_SIZE / 2;
  
  // Bad: States the obvious
  const collision = checkCollision(pizza, mouth); // Check collision
  ```

**Variable Naming**:
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MAX_HEALTH`, `TILE_SIZE`, `MOUTH_SPEED`)
- **Variables**: `camelCase` (e.g., `playerX`, `mouthSpeed`, `isColliding`)
- **Boolean**: Prefix with `is`, `has`, `can` (e.g., `isMoving`, `hasReachedTop`, `canJump`)
- **Functions**: `camelCase` (e.g., `checkCollision()`, `updateMouths()`)
- **Classes/Objects**: `PascalCase` (e.g., `Pizza`, `MouthObstacle`, `GameEngine`)

**File Naming**:
- Lowercase with hyphens: `pizza-frogger.js`, `collision-system.js`
- One major class/system per file
- Descriptive names: `mouth-obstacle.js` not `mob.js`

---

## ARCHITECTURE & DESIGN PATTERNS

### Core Architecture

```
┌─────────────────────────────────────────┐
│         Game Loop (60 FPS)              │
│   requestAnimationFrame(gameLoop)       │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  INPUT HANDLING                         │
│  - Keyboard input (arrow keys, WASD)    │
│  - Track pressed keys                   │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  UPDATE LOGIC                           │
│  - Update player position               │
│  - Update all obstacles                 │
│  - Check collisions                     │
│  - Update game state                    │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  RENDER                                 │
│  - Clear canvas                         │
│  - Draw all sprites                     │
│  - Draw UI                              │
└─────────────────────────────────────────┘
```

### Design Patterns to Use

**1. Entity-Component Model**
Each game object (pizza, mouth, hand, plate) should have:
- Position (x, y)
- Size (width, height)
- Velocity (vx, vy)
- Sprite/texture reference
- Update method
- Render method

```javascript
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
}
```

**2. Object Pooling**
Pre-allocate objects to avoid garbage collection pauses:
```javascript
class MouthPool {
  constructor(size = 20) {
    this.mouths = [];
    for (let i = 0; i < size; i++) {
      this.mouths.push(new MouthObstacle());
    }
    this.activeIndex = 0;
  }

  get() {
    return this.mouths[this.activeIndex++];
  }

  reset() {
    this.activeIndex = 0;
  }
}
```

**3. State Machine for Game States**
```javascript
const GameState = {
  MENU: "menu",
  PLAYING: "playing",
  PAUSED: "paused",
  LEVEL_COMPLETE: "levelComplete",
  GAME_OVER: "gameOver"
};

class Game {
  setState(newState) {
    if (this.state === newState) return;
    
    // Exit current state
    this[`exit_${this.state}`]?.();
    
    // Enter new state
    this.state = newState;
    this[`enter_${this.state}`]?.();
  }

  enter_playing() {
    // Reset level, start music, etc.
  }

  exit_playing() {
    // Cleanup
  }
}
```

**4. Observer Pattern (Event Bus)**
Decouple systems with events:
```javascript
class EventBus {
  constructor() {
    this.events = {};
  }

  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
  }

  emit(eventName, data) {
    if (this.events[eventName]) {
      this.events[eventName].forEach(cb => cb(data));
    }
  }
}

// Usage
eventBus.on("pizza:collided", (obstacle) => {
  audioManager.playSound("collision");
  gameState.lives--;
});

eventBus.emit("pizza:collided", mouthObstacle);
```

---

## GAME SYSTEMS

### 1. Input System
```javascript
class InputManager {
  constructor() {
    this.keys = {};
    window.addEventListener("keydown", e => this.handleKeyDown(e));
    window.addEventListener("keyup", e => this.handleKeyUp(e));
  }

  handleKeyDown(event) {
    this.keys[event.key.toLowerCase()] = true;
  }

  handleKeyUp(event) {
    this.keys[event.key.toLowerCase()] = false;
  }

  isPressed(key) {
    return this.keys[key.toLowerCase()] || false;
  }
}
```

**Input Mapping**:
- `ArrowUp` / `W` - Move pizza up
- `ArrowDown` / `S` - Move pizza down
- `ArrowLeft` / `A` - Move pizza left
- `ArrowRight` / `D` - Move pizza right
- `Space` - Jump (if implemented)
- `Escape` - Pause

### 2. Collision System
```javascript
function checkAABBCollision(rect1, rect2) {
  return rect1.x < rect2.x + rect2.width &&
         rect1.x + rect1.width > rect2.x &&
         rect1.y < rect2.y + rect2.height &&
         rect1.y + rect1.height > rect2.y;
}

function checkCollisions(pizza, obstacles) {
  obstacles.forEach(obstacle => {
    if (checkAABBCollision(pizza.getBounds(), obstacle.getBounds())) {
      eventBus.emit("collision", obstacle);
    }
  });
}
```

**Collision Types**:
- **Mouths & Hands**: Cause instant loss
- **Tables & Plates**: Moving platforms that carry pizza (can fall off)
- **Map Boundaries**: Instant loss if pizza goes off-screen

### 3. Rendering System
```javascript
class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.setupPixelPerfectRendering();
  }

  setupPixelPerfectRendering() {
    // For retro pixel-art look
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.imageSmoothingQuality = "low";
  }

  clear() {
    this.ctx.fillStyle = "#1a1a2e"; // Pizza parlor dark background
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawSprite(sprite, x, y, width, height) {
    // Handle scale, rotation if needed
    this.ctx.drawImage(sprite, x, y, width, height);
  }

  drawText(text, x, y, color = "#fff", size = 16) {
    this.ctx.fillStyle = color;
    this.ctx.font = `${size}px Arial`;
    this.ctx.fillText(text, x, y);
  }
}
```

### 4. Animation System
For sprite animations (pizza slice moving, mouth opening/closing):
```javascript
class AnimationFrame {
  constructor(sprite, frameX, frameY, frameWidth, frameHeight) {
    this.sprite = sprite;
    this.frameX = frameX;
    this.frameY = frameY;
    this.frameWidth = frameWidth;
    this.frameHeight = frameHeight;
  }
}

class Animator {
  constructor(spriteSheet) {
    this.spriteSheet = spriteSheet;
    this.animations = {};
    this.currentAnimation = null;
    this.currentFrame = 0;
    this.frameCounter = 0;
  }

  addAnimation(name, frames, speed) {
    this.animations[name] = { frames, speed };
  }

  play(name) {
    if (this.currentAnimation !== name) {
      this.currentAnimation = name;
      this.currentFrame = 0;
      this.frameCounter = 0;
    }
  }

  update() {
    if (!this.currentAnimation) return;
    const anim = this.animations[this.currentAnimation];
    this.frameCounter++;
    if (this.frameCounter >= anim.speed) {
      this.currentFrame = (this.currentFrame + 1) % anim.frames.length;
      this.frameCounter = 0;
    }
  }

  getCurrentFrame() {
    if (!this.currentAnimation) return null;
    return this.animations[this.currentAnimation].frames[this.currentFrame];
  }
}
```

### 5. Audio System
```javascript
class AudioManager {
  constructor() {
    this.audioContext = null;
    this.sounds = {};
    this.musicTrack = null;
    this.initialized = false;
  }

  initialize() {
    // Initialize on first user interaction
    if (this.initialized) return;
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    this.initialized = true;
  }

  async loadSound(name, url) {
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    this.sounds[name] = await this.audioContext.decodeAudioData(arrayBuffer);
  }

  playSound(name, volume = 0.5) {
    if (!this.initialized || !this.sounds[name]) return;
    const source = this.audioContext.createBufferSource();
    const gain = this.audioContext.createGain();
    
    source.buffer = this.sounds[name];
    gain.gain.value = volume;
    
    source.connect(gain);
    gain.connect(this.audioContext.destination);
    source.start(0);
  }

  playMusic(url, loop = true, volume = 0.3) {
    // Background music implementation
  }
}
```

---

## ENTITY CLASSES

### Pizza (Player)
```javascript
class Pizza extends GameObject {
  constructor(x, y) {
    super(x, y, TILE_SIZE, TILE_SIZE, spriteManager.getPizza());
    this.moveSpeed = TILE_SIZE; // Moves one tile at a time
    this.canMove = true;
  }

  update(input, deltaTime) {
    if (input.isPressed("arrowup") || input.isPressed("w")) {
      this.y = Math.max(0, this.y - this.moveSpeed);
      this.canMove = false;
    }
    if (input.isPressed("arrowdown") || input.isPressed("s")) {
      this.y = Math.min(CANVAS_HEIGHT - TILE_SIZE, this.y + this.moveSpeed);
      this.canMove = false;
    }
    if (input.isPressed("arrowleft") || input.isPressed("a")) {
      this.x = Math.max(0, this.x - this.moveSpeed);
      this.canMove = false;
    }
    if (input.isPressed("arrowright") || input.isPressed("d")) {
      this.x = Math.min(CANVAS_WIDTH - TILE_SIZE, this.x + this.moveSpeed);
      this.canMove = false;
    }
  }

  render(ctx) {
    ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);
  }
}
```

### Mouth Obstacle
```javascript
class MouthObstacle extends GameObject {
  constructor(x, y, speed, direction = 1) {
    super(x, y, TILE_SIZE * 1.5, TILE_SIZE, spriteManager.getMouth());
    this.speed = speed;
    this.direction = direction; // 1 = right, -1 = left
  }

  update(deltaTime) {
    this.x += this.speed * this.direction * deltaTime;
    
    // Wrap around screen
    if (this.direction > 0 && this.x > CANVAS_WIDTH) {
      this.x = -this.width;
    }
    if (this.direction < 0 && this.x + this.width < 0) {
      this.x = CANVAS_WIDTH;
    }
  }

  render(ctx) {
    if (this.direction < 0) {
      ctx.scale(-1, 1);
      ctx.drawImage(this.sprite, -this.x - this.width, this.y, this.width, this.height);
      ctx.scale(-1, 1);
    } else {
      ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);
    }
  }
}
```

### Grabbing Hand Obstacle
Similar to MouthObstacle but different sprite and behavior

### Table/Plate Platform
Moving platforms that carry the pizza (like Frogger logs)
```javascript
class Table extends GameObject {
  constructor(x, y, speed, direction = 1) {
    super(x, y, TILE_SIZE * 2, TILE_SIZE, spriteManager.getTable());
    this.speed = speed;
    this.direction = direction;
  }

  update(deltaTime) {
    this.x += this.speed * this.direction * deltaTime;
    // Wrap around...
  }

  carry(pizza) {
    // Move pizza with the table
    pizza.x += this.speed * this.direction * deltaTime;
  }
}
```

---

## LEVEL DESIGN

### Level Data Structure
```javascript
const LEVELS = [
  {
    number: 1,
    rows: [
      { type: "safe", y: 0 },           // Goal area (incomplete pizzas)
      { type: "mouth", speed: 2, dir: 1, count: 2 },
      { type: "safe", y: 0 },           // Safe row
      { type: "table", speed: 1.5, dir: -1, count: 2 },
      { type: "hand", speed: 2.5, dir: 1, count: 1 },
      { type: "safe", y: 0 },           // Starting area
    ]
  }
];
```

### Level Generator
```javascript
class LevelGenerator {
  static generate(levelData) {
    const obstacles = [];
    const TILE_HEIGHT = CANVAS_HEIGHT / levelData.rows.length;
    
    levelData.rows.forEach((row, index) => {
      const y = index * TILE_HEIGHT;
      
      if (row.type === "mouth") {
        for (let i = 0; i < row.count; i++) {
          const x = (i * CANVAS_WIDTH) / row.count;
          obstacles.push(new MouthObstacle(x, y, row.speed, row.dir));
        }
      }
      // Handle other obstacle types...
    });
    
    return obstacles;
  }
}
```

---

## PERFORMANCE GUIDELINES

### Target: 60 FPS (16.67ms per frame)

**Frame Budget**:
- Input: 1ms
- Update: 10ms
- Collision: 3ms
- Render: 2ms
- Overhead: 0.67ms

**Optimization Techniques**:
1. **Object Pooling**: Pre-allocate obstacle objects
2. **Spatial Partitioning**: Use grid-based collision checks
3. **Canvas Optimization**: 
   - Disable image smoothing for retro look
   - Use requestAnimationFrame
   - Clear only dirty regions (if possible)
4. **No Garbage Collection**: Avoid creating objects in game loop
5. **Efficient Collision**: Only check nearby objects

```javascript
class SpatialGrid {
  constructor(cellSize) {
    this.cellSize = cellSize;
    this.grid = {};
  }

  addEntity(entity) {
    const cellX = Math.floor(entity.x / this.cellSize);
    const cellY = Math.floor(entity.y / this.cellSize);
    const key = `${cellX},${cellY}`;
    if (!this.grid[key]) this.grid[key] = [];
    this.grid[key].push(entity);
  }

  getNearby(entity) {
    const cellX = Math.floor(entity.x / this.cellSize);
    const cellY = Math.floor(entity.y / this.cellSize);
    const nearby = [];
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const key = `${cellX + dx},${cellY + dy}`;
        if (this.grid[key]) nearby.push(...this.grid[key]);
      }
    }
    return nearby;
  }
}
```

---

## WEB AUDIO IMPLEMENTATION

### Initialization
Must be called after first user interaction (browser policy):
```javascript
function handleUserInteraction() {
  if (!audioManager.initialized) {
    audioManager.initialize();
    loadAudioAssets();
  }
}

document.addEventListener("click", handleUserInteraction);
document.addEventListener("keydown", handleUserInteraction);
```

### Sound Effects
- **Collision**: Short beep (100ms, high pitch)
- **Pizza Complete**: Success chime (200ms)
- **Level Complete**: Victory fanfare (1s)
- **Game Over**: Sad trombone (500ms)

### Background Music
- Looping retro arcade theme
- 44.1kHz sample rate
- OGG format (primary), MP3 fallback

---

## FILE STRUCTURE

```
pizzogger/
├── index.html
├── styles/
│   └── main.css
├── assets/
│   ├── sprites/
│   │   ├── pizza.png
│   │   ├── mouth.png
│   │   ├── hand.png
│   │   ├── table.png
│   │   ├── incomplete-pizza.png
│   │   └── tiles.png
│   └── audio/
│       ├── collision.wav
│       ├── complete.wav
│       ├── victory.wav
│       ├── game-over.wav
│       └── background-music.ogg
├── src/
│   ├── pizza-frogger.js          # Main game entry
│   ├── game-engine.js             # Game loop & state manager
│   ├── input-manager.js           # Input handling
│   ├── collision-system.js        # Collision detection
│   ├── renderer.js                # Canvas rendering
│   ├── audio-manager.js           # Web Audio API wrapper
│   ├── animator.js                # Sprite animation
│   ├── entities/
│   │   ├── pizza.js
│   │   ├── mouth-obstacle.js
│   │   ├── hand-obstacle.js
│   │   ├── table-platform.js
│   │   └── game-object.js
│   ├── levels/
│   │   ├── level-generator.js
│   │   └── level-data.js
│   └── utils/
│       ├── constants.js
│       ├── math-utils.js
│       └── sprite-manager.js
└── README.md
```

---

## TESTING CHECKLIST

Before calling code complete:
- [ ] Game loop runs at 60 FPS
- [ ] Pizza responds to all input directions immediately
- [ ] Mouths spawn and move smoothly
- [ ] Hands spawn and move smoothly
- [ ] Tables/plates spawn and move smoothly
- [ ] Collision detection works (no false positives/negatives)
- [ ] Sound effects play on collision
- [ ] Background music loops seamlessly
- [ ] Level transitions work
- [ ] Score tracking works
- [ ] Game over state triggers correctly
- [ ] Tested on Chrome, Firefox, Safari
- [ ] No console errors or warnings
- [ ] Memory stable over 5+ minute gameplay

---

## CODE REVIEW CHECKLIST

When reviewing code:
- [ ] Variable/function names are clear and follow conventions
- [ ] Comments explain WHY, not WHAT
- [ ] No magic numbers (use named constants)
- [ ] Functions under 50 lines
- [ ] No duplicate code (DRY principle)
- [ ] Error handling present
- [ ] Performance acceptable (60 FPS target)
- [ ] No memory leaks (cleanup event listeners)
- [ ] Consistent indentation and style
- [ ] No `var` declarations (use `const`/`let`)

---

## COMMON PITFALLS TO AVOID

1. **Garbage Collection Jank**: Don't create objects in game loop
   ```javascript
   // Bad ❌
   update() {
     const pos = { x: this.x, y: this.y }; // Creates new object every frame
   }
   
   // Good ✅
   update() {
     this.x += this.vx;
     this.y += this.vy;
   }
   ```

2. **Blocking Renders**: Don't load assets synchronously in game loop
   ```javascript
   // Bad ❌
   const img = new Image();
   img.src = url; // Blocks until loaded
   
   // Good ✅
   async function preload() {
     const img = new Image();
     await new Promise(resolve => {
       img.onload = resolve;
       img.src = url;
     });
   }
   ```

3. **Memory Leaks**: Always clean up event listeners
   ```javascript
   // Bad ❌
   window.addEventListener("keydown", handler);
   // Never removed
   
   // Good ✅
   const handler = (e) => { /* ... */ };
   window.addEventListener("keydown", handler);
   // Later...
   window.removeEventListener("keydown", handler);
   ```

4. **Collision Overflow**: Always reset/clear spatial data
   ```javascript
   // Bad ❌
   update() {
     this.spatialGrid.addEntity(pizza); // Adds every frame!
   }
   
   // Good ✅
   update() {
     this.spatialGrid.clear();
     this.spatialGrid.addEntity(pizza);
   }
   ```

5. **Audio Context Suspension**: Handle autoplay policy
   ```javascript
   // Good ✅
   if (this.audioContext.state === "suspended") {
     this.audioContext.resume();
   }
   ```

---

## SUMMARY

This pizza-themed Frogger game prioritizes:
1. **Retro Arcade Feel**: Pixel-perfect rendering, simple controls, high score tracking
2. **Performance**: 60 FPS on modern browsers, object pooling, efficient collision
3. **Clean Code**: Clear naming, modular systems, event-driven architecture
4. **Audio Integration**: Web Audio API with proper initialization and sound pooling
5. **Maintainability**: Well-organized files, documented patterns, consistent style

Follow these guidelines and the game will be approachable, fun, and a solid foundation for future features!
