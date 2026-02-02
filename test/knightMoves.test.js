import { knightMoves } from "../src/knightMoves";

describe('knightMoves BFS shortest path', () => {
  test('start equals target', () => {
    const result = knightMoves([0, 0], [0, 0])
    expect(result.steps).toBe(0)
    expect(result.path).toEqual([[0, 0]])
  })

  test('one move away', () => {
    const result = knightMoves([0, 0], [1, 2])
    expect(result.steps).toBe(1)
    expect(result.path).toEqual([[0, 0], [1, 2]])
  })

  test('longer path', () => {
    const result = knightMoves([3, 3], [7, 6])
    expect(result.steps).toBe(3)
    expect(result.path[0]).toEqual([3, 3])
    expect(result.path[result.path.length - 1]).toEqual([7, 6])
  })


  test('corner to corner', () => {
    const result = knightMoves([0, 0], [7, 7])
    expect(result.steps).toBe(6)
    expect(result.path[0]).toEqual([0, 0])
    expect(result.path[result.path.length - 1]).toEqual([7, 7])
  })
})
