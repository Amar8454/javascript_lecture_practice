const time = document.querySelector("#result");

function displayTime() {
  const date = new Date().toLocaleTimeString();
  time.innerHTML = `${date}`;
}

setInterval(displayTime, 1000);
