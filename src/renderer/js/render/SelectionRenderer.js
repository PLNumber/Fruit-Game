export class SelectionRenderer {
  static draw(ctx, selectionBox) {
    ctx.save();

    ctx.fillStyle = "rgba(70, 130, 180, 0.18)";
    ctx.strokeStyle = "rgba(30, 80, 140, 0.9)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);

    ctx.fillRect(
      selectionBox.x,
      selectionBox.y,
      selectionBox.width,
      selectionBox.height
    );

    ctx.strokeRect(
      selectionBox.x,
      selectionBox.y,
      selectionBox.width,
      selectionBox.height
    );

    ctx.restore();
  }
}
