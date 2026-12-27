function add7(number) {
    return number + 7
}

console.log(add7(10))

function multiply(n1, n2) {
    return n1 * n2
}

console.log(multiply(3, 2))

function capitalize(string) {
    return string[0].toUpperCase() + string.slice(1).toLowerCase()
}

console.log(capitalize("abcd"))
console.log(capitalize("ABCD"))
console.log(capitalize("aBcD"))

function lastLetter(string) {
    return string.slice(-1)
}

console.log(lastLetter("hello"))