
const screen = document.getElementById("screen");
const history = document.getElementById("history");

function append(value) {
    if (screen.value === "Error") screen.value = "0";

    if (screen.value === "0" && ![".", "+", "-", "*", "/", "%"].includes(value)) {
        screen.value = value;
    } else {
        screen.value += value;
    }
}

function clearScreen() {
    screen.value = "0";
    history.textContent = "";
}

function deleteChar() {
    screen.value = screen.value.slice(0, -1) || "0";
}

function calculate() {
    try {
        const expression = screen.value;

        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        history.textContent = expression + " =";
        screen.value = String(Number(result.toPrecision(12)));

    } catch {
        screen.value = "Error";
        history.textContent = "Invalid Calculation";
    }
}
