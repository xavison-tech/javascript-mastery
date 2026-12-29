let numbers = [1, 1, 2, 2, 3, 3, 4, 5, 5];

let position = 1;

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] !== numbers[position - 1]) {
        numbers[position] = numbers[i];
        position++;
    }
}

console.log(numbers.slice(0, position));