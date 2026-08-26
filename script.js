function add(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  let result = eval(display.value);
  result = Number(result.toFixed(10));
  display.value = result;
}
function backspace() {
  document.getElementById("display").value = document
    .getElementById("display")
    .value.slice(0, -1);
}
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    add(key);
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    add(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Escape") {
    clearDisplay();
  } else if (key === "Backspace") {
    backspace();
  }
});
