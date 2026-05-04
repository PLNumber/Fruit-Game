export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function normalizeBox(box) {
  const x = Math.min(box.x, box.x + box.width);
  const y = Math.min(box.y, box.y + box.height);

  return {
    x,
    y,
    width: Math.abs(box.width),
    height: Math.abs(box.height),
  };
}
