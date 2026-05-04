export class Apple {
  constructor({ id, row, column, value, x, y, size }) {
    this.id = id;
    this.row = row;
    this.column = column;
    this.value = value;

    this.x = x;
    this.y = y;
    this.size = size;

    this.removed = false;
    this.selected = false;
  }

  getRect() {
    return {
      x: this.x,
      y: this.y,
      width: this.size,
      height: this.size,
    };
  }
}
