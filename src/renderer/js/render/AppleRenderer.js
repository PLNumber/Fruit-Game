export class AppleRenderer {
  static draw(ctx, apple) {
    if (apple.removed) return;

    const centerX = apple.x + apple.size / 2;
    const centerY = apple.y + apple.size / 2;
    const radius = apple.size / 2;

    ctx.save();

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = apple.selected ? "#ffcc66" : "#e8483f";
    ctx.fill();

    ctx.lineWidth = apple.selected ? 4 : 2;
    ctx.strokeStyle = apple.selected ? "#4f7d2a" : "#982820";
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(centerX + 7, centerY - 13, 7, 4, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#4f7d2a";
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(apple.value), centerX, centerY + 2);

    ctx.restore();
  }
}
