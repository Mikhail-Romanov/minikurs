function getMax(a, b) {
    if (a > b) {
        return a
    } else {
        return b
    }
}

let max = getMax(40, 16)
console.log(max)

console.log(getMax(10, 5))
console.log(getMax(-5, 7))
