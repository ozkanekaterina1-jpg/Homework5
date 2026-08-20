const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const buttons = document.querySelectorAll(".operation-btn");
const result = document.getElementById("result");


const calculate = (a, b, operation) => {
    if (operation === "+") {
        return a + b;
    }
    if (operation === "-") {
        return a - b;
    }
    if (operation === "×") {
        return a * b;
    }
    if (operation === "÷") {
        if (b === 0) {
            return "На ноль делить нельзя";
        }
        return a / b;
    }
};
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const number1 = Number(num1.value);
        const number2 = Number(num2.value);
        const operation = button.textContent;
        const answer = calculate(
            number1,
            number2,
            operation
        );
        result.textContent = `Результат: ${answer}`;
    });

});