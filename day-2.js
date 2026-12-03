import { input } from "./day-2-input.js"

const wayPoints = "roygbv"

function calcJump(to, from) {
  if (to > from) {
    return to - from
  } else {
    return to - from + wayPoints.length
  }

}

function solvePartOne(puzzleInput) {
  let from = wayPoints.indexOf("r") // 0 
  let total = 0
  for (const order of puzzleInput) {
    const to = wayPoints.indexOf(order)
    total += calcJump(to, from)
    from = to
  }
  return total
}

function solvePartTwo(puzzleInput) {
  const hashMap = new Map()

  for (const letter of puzzleInput) {
    hashMap.set(letter, (hashMap.get(letter) ?? 0) + 1)
  }

  let currentColor = wayPoints.at(0) // r
  let total = 0
  for (let index = 0; index >= -5; index--) {
    if (hashMap.get(wayPoints.at(index))) {
      const from = wayPoints.indexOf(currentColor)
      const to = wayPoints.indexOf(wayPoints.at(index))
      total += calcJump(to, from) + (hashMap.get(wayPoints.at(index)) - 1) * wayPoints.length
      currentColor = wayPoints.at(index)
    }
  }
  return total
}

console.log(solvePartOne(input))
console.log(solvePartTwo(input))
