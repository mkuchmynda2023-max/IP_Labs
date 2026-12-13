// Завдання 1
function findMax(num1, num2) {
    return Math.max(num1, num2);
}
console.log("Більше число:", findMax(-5, 12));

// Завдання 2
const subtract = function(first, second) {
    return first - second;
};
console.log("Результат віднімання:", subtract(100, 35));

// Завдання 3
const sqrt = (n) => {
    return Math.sqrt(n);
};
console.log("Квадратний корінь з 81:", sqrt(81));

// Завдання 4
function geometricProgression(n, a, r) {
    if (n === 0) {
        return 0;
    }
    if (n === 1) {
        return a;
    }
    let currentTerm = a * (r ** (n - 1));
    return currentTerm + geometricProgression(n - 1, a, r);
}
console.log("Сума ряду (n=5, a=1, r=2):", geometricProgression(5, 1, 2));

// Завдання 5
function createDivider(divisor) {
    return function(value) {
        if (divisor === 0) {
            return "Ділення на 0 неможливе";
        }
        return value / divisor;
    };
}
const divByFour = createDivider(4);
console.log("32 / 4 =", divByFour(32));

// Завдання 6*
function processSet(set, callback) {
    set.forEach((element) => callback(element));
}
const myValues = new Set([2, 4, 6, 8]);
processSet(myValues, (v) => console.log("Квадрат елемента:", v * v));
