// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPassword);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  show(passwordView);
  hide(lostView);
  hide(wonView);
  attempts = 3;
  passwordInput.value = "";
  instructionLabel.textContent =
      "Enter your code (You can try 3 times only!)";
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  hide(lostView);
  show(wonView);
}
function showLost() {
    // You can use this function to dispaly the Lost View
  hide(passwordView);
  show(lostView);
  hide(wonView);
}

 
function handleCheck() {
     // Manage your logic when the button is pressed
    const password = passwordInput.value.trim();
    if (password === "") {
        instructionLabel.textContent = "Please enter your code!";
        return;
    }
    if (Number(password) === SECRET_CODE) {
        showWin();
    } else {
        attempts--;
        if (attempts === 0) {
            showLost();
        } else {
           instructionLabel.textContent =
                "Wrong code! You have " + attempts + " attempts left.";

            passwordInput.value = "";
            passwordInput.focus();
        }
    }
}

// MAIN   ---------------------------------------------------------
// PRESS ENTER TO CHECK
function handleEnterPassword(event) {
    if (event.key === "Enter") {
        handleCheck();
    }
}

// MAIN
showGame();
 