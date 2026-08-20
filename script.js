/*
const convertTemperature = (celsius, toFahrenheit) => {
    if (toFahrenheit === true) {
        return (celsius * 9 / 5) + 32;
    } else {
        return (celsius - 32) * 5 / 9;
    }
};

console.log(convertTemperature(10, true));
console.log(convertTemperature(50, true));
console.log(convertTemperature(32, false));
console.log(convertTemperature(180, false));
*/

/*
const validatePassword = (password) => {
    if (password.length <= 8) {
        return false;
    }
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    if (hasLetter && hasNumber) {
        return true;
    }
    return false;
};

console.log(validatePassword("qwerty987654321"));
console.log(validatePassword("19325"));
console.log(validatePassword("1932517222"));
console.log(validatePassword("password0103"));
 */


const calculate = (a, b, operation) => {
    if (operation === "+") {
        return a + b;
    }
    if (operation === "-") {
        return a - b;
    }
    if (operation === "*") {
        return a * b;
    }
    if (operation === "/") {
        return a / b;
    }
    return "Неизвестная операция";
};

console.log(calculate(15, 5, "+"));
console.log(calculate(20, 10, "-"));
console.log(calculate(25, 3, "*"));
console.log(calculate(30, 2, "/"));