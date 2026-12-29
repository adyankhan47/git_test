const list = document.querySelector("ul")
const input = document.querySelector("input")
const button = document.querySelector("button")

button.addEventListener("click", (event) => {
    event.preventDefault();
    const value = input.value
    input.value = ""
    const item = document.createElement("li")
    const span = document.createElement("span")
    const button = document.createElement("button")
    item.appendChild(span)
    item.appendChild(button)
    span.textContent = value
    button.textContent = "Delete"
    list.appendChild(item)
    button.addEventListener("click", () => {
        item.remove()
    })

    input.focus()
})