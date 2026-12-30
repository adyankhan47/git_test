function getRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

const container = document.querySelector(".container")

function createGrid(size) {
    container.replaceChildren()
    for(let i = 0; i < size * size; i++) {
        const box = document.createElement("div")
        box.classList.toggle("square")
        box.style.width = `${720 / size}px`
        box.style.height = `${720 / size}px`
        container.appendChild(box)
        let resetTimeout
        box.addEventListener("mouseenter", (event) => {
            clearTimeout(resetTimeout)
            box.style.backgroundColor = getRandomRGB()
        })
        box.addEventListener("mouseleave", (event) => {
            resetTimeout = setTimeout(() => {
                box.style.backgroundColor = "white"
            }, 5000)
        })
    }
}

createGrid(16)
const button = document.querySelector("button")
var size
button.addEventListener("click", () => {
    size = parseInt(prompt("Set number of squares per side for new grid. (Max: 100)"), 10)
    while(size > 100 || size == 0 || !Number.isInteger(size)) {
        size = parseInt(prompt("Set number of squares per side for new grid. (Max: 100)"), 10)
    }
    createGrid(size)
})

