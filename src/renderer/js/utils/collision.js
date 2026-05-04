export function isRectFullyInsideRect(inner, outer) {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.width <= outer.x + outer.width &&
    inner.y + inner.height <= outer.y + outer.height
  );
}

export function isRectCenterInsideRect(inner, outer) {
  const centerX = inner.x + inner.width / 2;
  const centerY = inner.y + inner.height / 2;

  return (
    centerX >= outer.x &&
    centerX <= outer.x + outer.width &&
    centerY >= outer.y &&
    centerY <= outer.y + outer.height
  );
}
