import { Apple } from "./Apple.js";
import { getRandomInt } from "../utils/math.js";
import {
  isRectFullyInsideRect,
  isRectCenterInsideRect,
} from "../utils/collision.js";

export class Board {
  constructor(config) {
    this.config = config;
    this.apples = [];
  }

  create() {
    this.apples = [];

    let id = 0;

    for (let row = 0; row < this.config.ROWS; row += 1) {
      for (let column = 0; column < this.config.COLUMNS; column += 1) {
        const value = getRandomInt(
          this.config.MIN_APPLE_VALUE,
          this.config.MAX_APPLE_VALUE
        );

        const x =
          this.config.BOARD_OFFSET_X +
          column * (this.config.APPLE_SIZE + this.config.APPLE_GAP);

        const y =
          this.config.BOARD_OFFSET_Y +
          row * (this.config.APPLE_SIZE + this.config.APPLE_GAP);

        this.apples.push(
          new Apple({
            id,
            row,
            column,
            value,
            x,
            y,
            size: this.config.APPLE_SIZE,
          })
        );

        id += 1;
      }
    }
  }

  selectApples(selectionBox, mode = "full") {
    this.clearSelection();

    this.apples.forEach((apple) => {
      if (apple.removed) return;

      const appleRect = apple.getRect();

      if (mode === "center") {
        apple.selected = isRectCenterInsideRect(appleRect, selectionBox);
        return;
      }

      apple.selected = isRectFullyInsideRect(appleRect, selectionBox);
    });
  }

  getSelectedApples() {
    return this.apples.filter((apple) => apple.selected && !apple.removed);
  }

  getSelectedSum() {
    return this.getSelectedApples().reduce((sum, apple) => {
      return sum + apple.value;
    }, 0);
  }

  removeSelectedApples() {
    const selectedApples = this.getSelectedApples();

    selectedApples.forEach((apple) => {
      apple.removed = true;
      apple.selected = false;
    });

    return selectedApples.length;
  }

  clearSelection() {
    this.apples.forEach((apple) => {
      apple.selected = false;
    });
  }
}
