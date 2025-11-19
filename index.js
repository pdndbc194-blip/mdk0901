// Основной файл приложения
const { calculateSum, formatMessage } = require('./utils.js');

console.log('Добро пожаловать в мой проект!');

const numbers = [1, 2, 3, 4, 5];
const sum = calculateSum(numbers);
console.log(`Сумма чисел: ${sum}`);

const message = formatMessage('Привет, GitHub!');
console.log(message);