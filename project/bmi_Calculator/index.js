const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const Height = parseInt(document.querySelector("#height").value);
  const Weight = parseInt(document.querySelector("#weight").value);
  const result = document.querySelector("#result");
  const resultGuide = document.querySelector("#resultGuide");
  const BMI = (Weight / ((Height * Height) / 10000)).toFixed(2);

  if (Height === "" || Height < 0 || isNaN(Height)) {
    result.innerHTML = `Please inter valid Height`;
  } else if (Weight === "" || Weight < 0 || isNaN(Weight)) {
    result.innerHTML = `Please inter valid Weight`;
  } else {
    result.innerHTML = `<h3> ${BMI}</h3>`;
  }

  if (BMI < 18.6) {
    resultGuide.innerHTML = `Under Weight ${BMI}`;
  } else if (BMI == 18.6 || 24.9) {
    resultGuide.innerHTML = `Normal Range ${BMI}`;
  } else {
    resultGuide.innerHTML = `overWeight ${BMI}`;
  }
});
