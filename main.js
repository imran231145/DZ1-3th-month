var message = document.getElementById("message");

document.querySelector(".red").onclick = function () {
  message.textContent = "Стоп";
};

document.querySelector(".yellow").onclick = function () {
  message.textContent = "Ожидание";
};

document.querySelector(".green").onclick = function () {
  message.textContent = "Иди";
};