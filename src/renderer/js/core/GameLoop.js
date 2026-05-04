export class GameLoop {
  constructor({ update, render }) {
    this.update = update;
    this.render = render;
    this.animationId = null;
    this.running = false;
  }

  start() {
    if (this.running) return;

    this.running = true;

    const loop = () => {
      if (!this.running) return;

      this.update();
      this.render();

      this.animationId = requestAnimationFrame(loop);
    };

    loop();
  }

  stop() {
    this.running = false;

    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
}
