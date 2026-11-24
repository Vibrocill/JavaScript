let numbers = [];

function addNumber(number) {
    numbers.push(number);
    console.log(`Number ${number} added to an array`);
}

function analyzeNumbers() {
    let positive = 0;
    let negative = 0;
    let zero = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > 0) {
            positive = positive + 1;
        } else if (numbers[i] < 0) {
            negative = negative + 1;
        } else {
            zero = zero + 1;
        }
    }

    console.log(`Positiv: ${positive}`);
    console.log(`Negativ: ${negative}`);
    console.log(`Zero: ${zero}`);
}

addNumber(5);
addNumber(-3);
addNumber(0);
addNumber(10);
addNumber(-7);

analyzeNumbers();