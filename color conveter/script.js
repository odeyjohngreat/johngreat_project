const generateBtn = document.getElementById("generate-btn")
const paletteContainer = document.querySelector(".palette-container")

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("copy-btn")) {
        const hexValue = event.target.previousElementSibling.textContent;
        
        navigator.clipboard.writeText(hexValue)
            
            .then(() => {
                alert(`Copied ${hexValue} to clipboard!`);
            })
            .catch((error) => {
                console.error("Failed to copy text: ", error);
            });
    }
});

function generatePalette() {
    const colorBoxes = document.querySelectorAll(".color-box")
    const colors = Array.from({ length: colorBoxes.length }, generateRandomColor)

    updatePaletteDisplay(colors)
}

function generateRandomColor() {
    const letters = "0123456789ABCDEF"
    let color = "#"

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)]
    }

    return color
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box")

    colorBoxes.forEach((box, index) => {
        const color = colors[index]
        const colorDiv = box.querySelector(".color")
        const hexValue = box.querySelector(".hex-value")

        if (colorDiv) {
            colorDiv.style.backgroundColor = color
        }
        if (hexValue) {
            hexValue.textContent = color
        }
    })
}

//generatePalette();