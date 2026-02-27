const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operator = document.getElementById("operator");
const calculateBtn = document.getElementById("calculate");
const clearBtn = document.getElementById("clear");
const result = document.getElementById("result");
const historyList = document.getElementById("history-list");
const container = document.querySelector(".calculator-container");

const colorBtn = document.getElementById("color-btn");
const colorPicker = document.getElementById("color-picker");

// Load saved background
const savedColor = localStorage.getItem("bgColor");
if (savedColor) container.style.backgroundColor = savedColor;

// Load history
let savedHistory = JSON.parse(localStorage.getItem("calcHistory")) || [];
savedHistory.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
});

calculateBtn.addEventListener("click", function () {

    if (num1.value === "" || num2.value === "") {
        result.textContent = "Please enter both numbers!";
        result.style.color = "orange";
        return;
    }

    const value1 = Number(num1.value);
    const value2 = Number(num2.value);
    const op = operator.value;

    let finalResult;

    if (op === "+") finalResult = value1 + value2;
    else if (op === "-") finalResult = value1 - value2;
    else if (op === "*") finalResult = value1 * value2;
    else if (op === "/") {
        if (value2 === 0) finalResult = "Cannot divide by zero";
        else finalResult = value1 / value2;
    }

    result.textContent = "Result: " + finalResult;

    if (typeof finalResult === "number") {
        if (finalResult > 0) result.style.color = "green";
        else if (finalResult < 0) result.style.color = "red";
        else result.style.color = "blue";

        const now = new Date();
        const timestamp = now.toLocaleString();
        const historyEntry = `${value1} ${op} ${value2} = ${finalResult} (${timestamp})`;

        const li = document.createElement("li");
        li.textContent = historyEntry;
        historyList.appendChild(li);

        savedHistory.push(historyEntry);
        localStorage.setItem("calcHistory", JSON.stringify(savedHistory));
    }
});

clearBtn.addEventListener("click", function () {
    num1.value = "";
    num2.value = "";
    result.textContent = "Result:";
    result.style.color = "black";
    historyList.innerHTML = "";
    localStorage.removeItem("calcHistory");
});

// Toggle color picker
colorBtn.addEventListener("click", () => {
    colorPicker.style.display =
        colorPicker.style.display === "none" ? "block" : "none";
});

// Change container color
document.querySelectorAll(".color-choice").forEach(btn => {
    btn.addEventListener("click", () => {
        const chosenColor = btn.getAttribute("data-color");
        container.style.backgroundColor = chosenColor;
        localStorage.setItem("bgColor", chosenColor);
        colorPicker.style.display = "none";
    });
});
