import { knightMoves } from "./knightMoves.js"

export const knightsTravails = (start, target) => {
  const result = knightMoves(start, target)
  console.log(`You made it in ${result.steps} ${result.steps <= 1 ? 'move' : 'moves'}! Here's your path:`)
  result.path.forEach(([x, y]) => console.log([x, y]))
}

knightsTravails([0, 0], [3, 3])
knightsTravails([3, 3], [0, 0])
knightsTravails([0, 0], [7, 7])
