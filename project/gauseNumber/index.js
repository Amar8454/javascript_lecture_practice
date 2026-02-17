let randomNumber = Math.floor(Math.random() * 100 + 1);

const userInput = document.querySelector("#guessValue");
const submitBtn = document.querySelector("#submitBtn");
const lowOrHigh = document.querySelector(".lowOrHigh");
const preGuess = document.querySelector(".guesses");
const remaining = document.querySelector(".lastResult");
const startOver = document.querySelector(".resultPara");

const createPara = document.createElement("p");
let preViousGuesses = [];
let playGame = true;
let numGuess = 0;

if (playGame) {
  submitBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const userGuess = parseInt(userInput.value);
    validateGuess(userGuess);
  });
}

function validateGuess(userGuess) {
  if (isNaN(userGuess)) {
    alert(`Please enter a valid number`);
  } else if (userGuess < 1) {
    alert(`Your Guessing number is More than 1 `);
  } else if (userGuess > 100) {
    alert(`Your Guessing number is Less than 100`);
  } else {
    preViousGuesses.push(userGuess);
    if (numGuess === 11) {
      cleanUpGuess(userGuess);
      displayMessage(`Game Over. Random number was ${randomNumber}`);
      endGame();
    } else {
      cleanUpGuess(userGuess);
      checkGuess(userGuess);
    }
  }
}
function checkGuess(userGuess) {
  if (userGuess === randomNumber) {
    displayMessage(`You Guessed it right`);
    endGame();
  } else if (userGuess < randomNumber) {
    displayMessage(`You Guess TOOO Low Number`);
  } else if (userGuess > randomNumber) {
    displayMessage(`You Guess TOOO High Number`);
  }
}
function cleanUpGuess(userGuess) {
  userInput.value = "";
  preGuess.innerHTML += `${userGuess} , `;
  numGuess++;
  remaining.innerHTML = `${11 - numGuess}`;
}
function displayMessage(message) {
  lowOrHigh.innerHTML = `<h2>${message}</h2>`;
}
function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  createPara.classList.add("button");
  createPara.innerHTML = `<h2 id="newGame"> Start new Game</h2>`;
  createPara.style.backgroundColor = "green";
  createPara.style.color = "white";
  createPara.style.border = "2px solid green";
  createPara.style.width = "fit-content";
  createPara.style.margin = "0 auto";
  createPara.style.borderRadius = "10px";
  createPara.style.padding = "5px";
  createPara.style.cursor = "pointer"; 
  startOver.appendChild(createPara);
  playGame = false;
  newGame();
}
function newGame() {
  const newGameBtn = document.querySelector("#newGame");
  newGameBtn.addEventListener("click", function (e) {
    randomNumber = Math.floor(Math.random() * 100 + 1);
    preViousGuesses = [];
    numGuess = 1;
    preGuess.innerHTML = "";
    lowOrHigh.innerHTML = "";
    remaining.innerHTML = `${11 - numGuess}`;
    userInput.removeAttribute("disabled");
    startOver.removeChild(createPara);
    playGame = true;
  });
}
