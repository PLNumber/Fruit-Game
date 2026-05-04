import { GAME_CONFIG } from "../config/gameConfig.js";
import { GameState } from "./GameState.js";
import { GameLoop } from "./GameLoop.js";
import { Board } from "../board/Board.js";
import { DragController } from "../input/DragController.js";
import { ScoreManager } from "../managers/ScoreManager.js";
import { TimerManager } from "../managers/TimerManager.js";
import { CanvasRenderer } from "../render/CanvasRenderer.js";

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.config = GAME_CONFIG;

    this.state = GameState.READY;

    this.board = new Board(this.config);
    this.dragController = new DragController();
    this.scoreManager = new ScoreManager();
    this.timerManager = new TimerManager(this.config.TIME_LIMIT_SECONDS);
    this.renderer = new CanvasRenderer(canvas, this.config);

    this.loop = new GameLoop({
      update: () => this.update(),
      render: () => this.render(),
    });

    this.bindInputEvents();
  }

  start() {
    this.board.create();
    this.scoreManager.reset();
    this.timerManager.start();

    this.dragController.reset();
    this.state = GameState.PLAYING;

    this.loop.start();
  }

  restart() {
    this.loop.stop();
    this.start();
  }

  finish() {
    this.state = GameState.FINISHED;
    this.dragController.reset();
    this.board.clearSelection();
    this.loop.stop();
    this.render();
  }

  update() {
    if (this.state !== GameState.PLAYING) return;

    this.timerManager.update();

    if (this.timerManager.isTimeOver()) {
      this.finish();
    }
  }

  render() {
    this.renderer.render({
      gameState: this.state,
      apples: this.board.apples,
      score: this.scoreManager.getScore(),
      remainingSeconds: this.timerManager.getRemainingSeconds(),
      selectionBox: this.dragController.isDragging
        ? this.dragController.getSelectionBox()
        : null,
      selectedSum: this.board.getSelectedSum(),
      targetSum: this.config.TARGET_SUM,
    });
  }

  renderReadyScreen() {
    this.renderer.renderReadyScreen();
  }

  bindInputEvents() {
    this.canvas.addEventListener("mousedown", (event) => {
      if (this.state !== GameState.PLAYING) return;

      const position = this.getCanvasPosition(event);
      this.dragController.start(position.x, position.y);
    });

    this.canvas.addEventListener("mousemove", (event) => {
      if (this.state !== GameState.PLAYING) return;
      if (!this.dragController.isDragging) return;

      const position = this.getCanvasPosition(event);
      this.dragController.move(position.x, position.y);

      const selectionBox = this.dragController.getSelectionBox();
      this.board.selectApples(selectionBox, this.config.SELECTION_MODE);
    });

    window.addEventListener("mouseup", () => {
      if (this.state !== GameState.PLAYING) return;
      if (!this.dragController.isDragging) return;

      this.handleDragEnd();
    });

    this.canvas.addEventListener("mouseleave", () => {
      if (this.state !== GameState.PLAYING) return;
      if (!this.dragController.isDragging) return;

      this.handleDragEnd();
    });
  }

  handleDragEnd() {
    this.dragController.end();

    const selectedSum = this.board.getSelectedSum();

    if (selectedSum === this.config.TARGET_SUM) {
      const removedCount = this.board.removeSelectedApples();
      this.scoreManager.addScore(removedCount);
    } else {
      this.board.clearSelection();
    }

    this.dragController.reset();
  }

  getCanvasPosition(event) {
    const rect = this.canvas.getBoundingClientRect();

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }
}
