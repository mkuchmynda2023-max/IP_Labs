console.log(x1); 
var x1 = 10;
let x2 = 20;
const x3 = 30;

function runScope() {
    if (true) {
        var m = 5;
        let n = 10;
        const k = 15;
    }
    console.log(m); 
}
runScope();

console.log(5 + "5"); 
console.log("5" - 2); 
console.log(true + false); 
console.log(null + 1);
console.log(undefined + 1); 
console.log(0 == false); 
console.log(0 === false); 

const human = {
    name: "John",
    age: 30
};
human.age = 31;
human.city = "New York";
console.log(human); 

Object.freeze(human);
human.age = 99; 
console.log(human);

function checkType(data) {
    return typeof(data);
}

console.log(checkType(10)); 
console.log(checkType("Hello"));
console.log(checkType(null)); 
