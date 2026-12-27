const redButton = document.querySelector("#redButton");
const yellowButton = document.querySelector("#yellowButton");
const greenButton = document.querySelector("#greenButton");

let redLight = document.querySelector("#redLight");
let yellowLight = document.querySelector("#yellowLight");
let greenLight = document.querySelector("#greenLight");

let message = document.querySelector("#message");

redButton.addEventListener("click", function () {
  redLight.style.opacity = "1";

  yellowLight.style.opacity = "0.2";
  greenLight.style.opacity = "0.2";

  message.textContent = "STOP!";
});

yellowButton.addEventListener("click", function () {
  yellowLight.style.opacity = "1";

  redLight.style.opacity = "0.2";
  greenLight.style.opacity = "0.2";

  message.textContent = "GET READY!";
});

greenButton.addEventListener("click", function () {
  greenLight.style.opacity = "1";

  redLight.style.opacity = "0.2";
  yellowLight.style.opacity = "0.2";

  message.textContent = "GO!";
});
