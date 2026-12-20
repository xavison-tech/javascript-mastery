let numbers = [0, 1, 0, 3, 12];

let position = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== 0) {
        let temp = numbers[i];
        numbers[i] = numbers[position];
        numbers[position] = temp;

        position++;
    }
}

console.log(numbers);
