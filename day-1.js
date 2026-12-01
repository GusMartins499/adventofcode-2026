import { input } from './day-1-input.js'

const hashMap = new Map()
for (const num of input) {
  hashMap.set(num, (hashMap.get(num) ?? 0) + 1)
}

const array = [...hashMap].toSorted((a, b) => b[1] - a[1])
console.log(array.slice(0, 3))
// part two
console.log(array.reverse().slice(0, 3))