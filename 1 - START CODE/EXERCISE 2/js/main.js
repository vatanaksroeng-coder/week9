 

// Generate a random hexadecimal color
function getRandomHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}


// When clicking on the RANDOM COLOR button:
// -	Generate a random color
// -	Set the body background color with this color
// -	Set the color label with the value of this color
let button = document.querySelector("button");
let resultColor = document.getElementById("result-color");

// When clicking the Random Color button
button.addEventListener("click", function() {
// 1. Generate a random color
    let randomColor = getRandomHexColor();
// 2. Change the body background color
    document.body.style.backgroundColor = randomColor;
// 3. Display the hexadecimal color value
    resultColor.textContent = randomColor;

});

