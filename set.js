function greet() {
  console.log("Hello");
}

const id = setInterval(() => {
  greet();
}, 2000);

// clearInterval(id)