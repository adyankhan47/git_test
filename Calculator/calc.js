const body = document.querySelector(".buttons")
for(let i = 0; i <= 9; i++) {
    const button = document.createElement("button")
    button.textContent = `${i}`
    button.classList.toggle("button")
    button.addEventListener("click", () => update(i))
    body.appendChild(button) 
}

const sub = document.createElement("button")
sub.textContent = "-"
body.appendChild(sub) 
sub.classList.toggle("button")
sub.addEventListener("click", () => update("-"))

const ad = document.createElement("button")
ad.textContent = "+"
body.appendChild(ad) 
ad.classList.toggle("button")
ad.addEventListener("click", () => update("+"))

const mult = document.createElement("button")
mult.textContent = "*"
body.appendChild(mult) 
mult.classList.toggle("button")
mult.addEventListener("click", () => update("*"))

const div = document.createElement("button")
div.textContent = "/"
body.appendChild(div)
div.classList.toggle("button")
div.addEventListener("click", () => update("/"))

const equal = document.createElement("button")
equal.textContent = "="
body.appendChild(equal)
equal.classList.toggle("button")
equal.addEventListener("click", () => update("="))

const clear = document.createElement("button")
clear.textContent = "C"
body.appendChild(clear)
clear.classList.toggle("button")
clear.classList.add("clear")
clear.addEventListener("click", () => {
    display.textContent = ""
    operator = ``
    inOperator = false
    hasResult = false
    n1 = undefined
    n2 = undefined
})


const display = document.querySelector(".display")
var inOperator
var hasResult = false
var operators = "+-/*"
function update(button) {
    if(Number.isInteger(button)) {
        if (hasResult) {
            display.textContent = ""
            n1 = undefined
            n2 = undefined
            operator = undefined
            inOperator = false
            hasResult = false
        }

        display.textContent += `${button}`
        if (inOperator) {
            if (n2 === undefined) {
                n2 = button
            } else {
                n2 = n2 * 10 + button
            }
        } else {
            if (n1 === undefined) {
                n1 = button
            } else {
                n1 = n1 * 10 + button
            }
        }
    } else if (operators.includes(button)) {
        if (n1 === undefined) {
            return
        }

        if (inOperator && n2 !== undefined) {
            n1 = operate(n1, n2, operator)
            n2 = undefined
            display.textContent = `${n1}`
        } else if (inOperator) {
            display.textContent = display.textContent.slice(0, -1)
        }

        display.textContent += `${button}`
        operator = button
        inOperator = true
        hasResult = false
    } else if (button === "=" && inOperator && n2 !== undefined) {
        const result = Math.round(operate(n1, n2, operator) * 1000) /1000
        display.textContent = `${result}`
        n1 = result
        n2 = undefined
        operator = undefined
        inOperator = false
        hasResult = true
    }
}
function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    return a / b
}

var n1 
var operator
var n2

function operate(n1, n2, operator) {
    if(operator == "+") {
        return add(n1, n2)
    } else if (operator == "-") {
        return subtract(n1, n2)
    } else if (operator == "/") {
        return divide(n1, n2)
    } else if (operator == "*") {
        return multiply(n1, n2)
    }
}