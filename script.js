const display = document.getElementById("display");

function opendToDisplay(input) {
    display.value += input;
}

function opendToDisplay(input) {
    if (input === '🧮') return;
    display.value += input;
  }


function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function opendToDisplay(input) {
    if (input === '🧮') return;
    display.value += input;
  }

