// Вспомогательные функции
function calculateSum(numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

function formatMessage(text) {
    return `📝 ${text.toUpperCase()} 📝`;
}

module.exports = {
    calculateSum,
    formatMessage
};