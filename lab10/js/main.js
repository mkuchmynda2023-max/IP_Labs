// Завдання 1: Вивід матриці одним блоком
let n = Number(prompt("Розмір матриці n:"));
let matrix = "";

for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
        if ((y + x) % 2 === 0) {
            matrix += "1 ";
        } else {
            matrix += "0 ";
        }
    }
    matrix += "\n";
}
console.log(matrix);

// Завдання 2: Геометричний ряд
let a = Number(prompt("Початкове число a:"));
let r = Number(prompt("Множник r:"));
let count = Number(prompt("Кількість елементів n:"));

let s = 0;
let text = "";

for (let step = 0; step < count; step++) {
    let value = a * (r ** step);
    s = s + value;
    text = text + value + (step < count - 1 ? " + " : "");
}
console.log("S = " + text + " = " + s);

// Завдання 3: Калькулятор
while (true) {
    let sign = prompt("Виберіть дію (+, -, *, /, %) або введіть end:");
    if (sign === "end") {
        console.log("Вихід з програми.");
        break;
    }

    let aNum = Number(prompt("Число 1:"));
    let bNum = Number(prompt("Число 2:"));
    let res = 0;

    switch (sign) {
        case "+":
            res = aNum + bNum;
            console.log("Відповідь:", res);
            break;
        case "-":
            res = aNum - bNum;
            console.log("Відповідь:", res);
            break;
        case "*":
            res = aNum * bNum;
            console.log("Відповідь:", res);
            break;
        case "/":
            if (bNum === 0) {
                alert("На нуль ділити не можна!");
            } else {
                res = aNum / bNum;
                console.log("Відповідь:", res);
            }
            break;
        case "%":
            res = aNum % bNum;
            console.log("Відповідь:", res);
            break;
        default:
            alert("Неправильний знак операції");
    }
}
