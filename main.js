let { add } = require('./add.js');
let {sub} = require('./sub.js');
let {multiply} = require('./multiply.js');
let {divide} = require('./divide.js');
a = add(2,2)
console.log(`here I'm using add function answer is ${a}`)

b = sub(4,2)
console.log(`here I'm using subtract function answer is ${b}`)

c = multiply(3,3)
console.log(`here I'm using multiply function answer is ${c}`)

d = divide(8,2)
console.log(`here I'm using divide function answer is ${d}`)
document.getElementById('add').onclick = function() {
    calculate('add');
};
document.getElementById('sub').onclick = function() {
    calculate('sub');
};
document.getElementById('mul').onclick = function() {
    calculate('mul');
};
document.getElementById('div').onclick = function() {
    calculate('div');
};

function calculate(operation) {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    let result = '';

    if (isNaN(num1) || isNaN(num2)) {
        result = 'Please enter both numbers.';
    } else {
        switch (operation) {
            case 'add':
                result = num1 + num2;
                break;
            case 'sub':
                result = num1 - num2;
                break;
            case 'mul':
                result = num1 * num2;
                break;
            case 'div':
                result = num2 !== 0 ? num1 / num2 : 'Cannot divide by zero';
                break;
        }
    }
    document.getElementById('result').textContent = result;
}