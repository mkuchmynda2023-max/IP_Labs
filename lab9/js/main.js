// 1. Підняття змінних
console.log(x1); // undefined
var x1 = 10;

// console.log(x2); // ReferenceError: Cannot access 'x2' before initialization
let x2 = 20;

// console.log(x3); // ReferenceError: Cannot access 'x3' before initialization
const x3 = 30;

// 2. Видимість змінних у блоці if
function runScope() {
    if (true) {
        var m = 5;
        let n = 10;
        const k = 15;
    }
    console.log(m); // 5 (var ігнорує блокову видимість if)
    // console.log(n); // ReferenceError (блокова видимість)
    // console.log(k); // ReferenceError (блокова видимість)
}
runScope();

// 3. Неявне приведення типів
console.log(5 + "5"); // "55" (додавання з рядком дає рядок)
console.log("5" - 2); // 3 (віднімання працює тільки з числами)
console.log(true + false); // 1 (булеві значення стають 1 і 0)
console.log(null + 1); // 1 (null стає 0)
console.log(undefined + 1); // NaN (неможливо перетворити на число)
console.log(0 == false); // true (значення рівні після приведення)
console.log(0 === false); // false (різні типи даних)

// 4. Зміна об'єкта та заморожування
const human = {
    name: "John",
    age: 30
};
human.age = 31;
human.city = "New York";
console.log(human); // Поля змінюються, бо об'єкт мутабельний

// human = { name: "Alice", age: 25 }; // Помилка TypeError

Object.freeze(human);
human.age = 99; // Не спрацює через freeze
console.log(human);

// 5. Функція перевірки типу
function checkType(data) {
    return typeof(data);
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"
