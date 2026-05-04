export class UIRenderer {
  static drawTopBar(ctx, { score, remainingSeconds, selectedSum, targetSum }) {
    ctx.save();

    ctx.fillStyle = "#4a341f";
    ctx.font = "bold 22px Arial";
    ctx.textBaseline = "middle";

    ctx.textAlign = "left";
    ctx.fillText(`점수: ${score}`, 30, 35);

    ctx.textAlign = "center";
    ctx.fillText(`선택 합계: ${selectedSum} / ${targetSum}`, 430, 35);

    ctx.textAlign = "right";
    ctx.fillText(`시간: ${remainingSeconds}`, 830, 35);

    ctx.restore();
  }

  static drawGameOver(ctx, score) {
    ctx.save();

    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "bold 48px Arial";
    ctx.fillText("게임 종료", ctx.canvas.width / 2, ctx.canvas.height / 2 - 40);

    ctx.font = "bold 28px Arial";
    ctx.fillText(`최종 점수: ${score}`, ctx.canvas.width / 2, ctx.canvas.height / 2 + 15);

    ctx.font = "20px Arial";
    ctx.fillText("다시 시작 버튼을 누르세요.", ctx.canvas.width / 2, ctx.canvas.height / 2 + 60);

    ctx.restore();
  }
}
