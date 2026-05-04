import { normalizeBox } from "../utils/math.js";

export class DragController {
  constructor() {
    this.reset();
  }

  start(x, y) {
    this.isDragging = true;

    this.startX = x;
    this.startY = y;

    this.currentX = x;
    this.currentY = y;
  }

  move(x, y) {
    if (!this.isDragging) return;

    this.currentX = x;
    this.currentY = y;
  }

  end() {
    this.isDragging = false;
  }

  getSelectionBox() {
    return normalizeBox({
      x: this.startX,
      y: this.startY,
      width: this.currentX - this.startX,
      height: this.currentY - this.startY,
    });
  }

  reset() {
    this.isDragging = false;

    this.startX = 0;
    this.startY = 0;

    this.currentX = 0;
    this.currentY = 0;
  }
}
