export const knightMoves = (start, target) => {
  const directions = [
    [2, 1], [1, 2], [-1, 2], [-2, 1],
    [-2, -1], [-1, -2], [1, -2], [2, -1]
  ];

  const isValid = (x, y) => x >= 0 && x < 8 && y >= 0 && y < 8
  const key = (x, y) => `${x},${y}`

  const [targetX, targetY] = target
  const queue = [start]
  const seen = new Set([key(start[0], start[1])])
  const parentMap = new Map()

  while (queue.length > 0) {
    const [currentX, currentY] = queue.shift()

    if (currentX === targetX && currentY === targetY) break

    for (const [directionX, directionY] of directions) {
      const nextX = currentX + directionX
      const nextY = currentY + directionY
      const posKey = key(nextX, nextY)

      if (!isValid(nextX, nextY) || seen.has(posKey)) continue

      seen.add(posKey)
      queue.push([nextX, nextY])
      parentMap.set(posKey, [currentX, currentY])
    }
  }

  const path = []
  let currentPos = target

  while (currentPos) {
    path.push(currentPos)
    currentPos = parentMap.get(key(currentPos[0], currentPos[1]))
  }

  return { steps: path.length - 1, path: path.reverse() }
}
