import { GameState } from "../core/GameState.js";
import { AppleRenderer } from "./AppleRenderer.js";
import { SelectionRenderer } from "./SelectionRenderer.js";
import { UIRenderer } from "./UIRenderer.js";

export class CanvasRenderer {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.config = config;
  }

  clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  render(payload) {
    this.clear();
    this.drawBackground();

    payload.apples.forEach((apple) => {
      AppleRenderer.draw(this.ctx, apple);
    });

    if (payload.selectionBox) {
      SelectionRenderer.draw(this.ctx, payload.selectionBox);
    }

    UIRenderer.drawTopBar(this.ctx, {
      score: payload.score,
      remainingSeconds: payload.remainingSeconds,
      selectedSum: payload.selectedSum,
      targetSum: payload.targetSum,
    });

    if (payload.gameState === GameState.FINISHED) {
      UIRenderer.drawGameOver(this.ctx, payload.score);
    }
  }

  renderReadyScreen() {
    this.clear();
    this.drawBackground();

    this.ctx.save();
    this.ctx.fillStyle = "#4a341f";
    this.ctx.textAlign = "center";

    this.ctx.font = "bold 42px Arial";
    this.ctx.fillText("Apple Box Puzzle", this.canvas.width / 2, 230);

    this.ctx.font = "22px Arial";
    this.ctx.fillText("드래그로 사과를 선택해서 합이 10이면 제거됩니다.", this.canvas.width / 2, 290);
    this.ctx.fillText("시작 버튼을 누르세요.", this.canvas.width / 2, 330);

    this.ctx.restore();
  }

  drawBackground() {
    this.ctx.save();

    this.ctx.fillStyle = "#fff8df";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = "#f1dfb8";
    this.ctx.fillRect(0, 0, this.canvas.width, 70);

    this.ctx.restore();
  }
}
