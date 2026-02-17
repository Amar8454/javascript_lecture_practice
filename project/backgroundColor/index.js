const randomColor = () => {
  const hex = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
};

let ValidInterval;
function startColorChanging() {
  ValidInterval = setInterval(colorChanging, 1000);
  function colorChanging() {
    document.body.style.backgroundColor = randomColor();
  }
}

function stopColorChanging() {
  clearInterval(ValidInterval);
  ValidInterval = null;
}

document.querySelector("#start").addEventListener("click", startColorChanging);

document.querySelector("#stop").addEventListener("click", stopColorChanging);
