const buttons = document.querySelectorAll(".button");
const h1 = document.querySelector("h1");

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const target = event.target;
    if (target.id === "grey") {
      document.body.style.backgroundColor = target.id;
      h1.style.color = "pink";
    }
    if (target.id === "blue") {
      document.body.style.backgroundColor = target.id;
      h1.style.color = "yellow";
    }
    if (target.id === "white") {
      document.body.style.backgroundColor = target.id;
      h1.style.color = "black";
    }
    if (target.id === "red") {
      document.body.style.backgroundColor = target.id;
      h1.style.color = "white";
    }
  });
});
