let numbers = [];

function addNumber(number) {
    numbers.push(number);
    console.log(`Number ${number} added to an array.`);
}

function calculateAverage() {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    let average = sum / numbers.length;

    console.log(`Average: ${average.toFixed(2)}`);
} 

addNumber(5);
addNumber(10);
addNumber(7);

calculateAverage();