
// Remove duplicates
let numbers = [1, 1, 2, 2, 3, 3, 4, 5, 5];

let position = 1;

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] !== numbers[position - 1]) {
        numbers[position] = numbers[i];
        position++;
    }
}

console.log(numbers.slice(0, position));


for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i] === numbers[i + 1]) {
        numbers.splice(i + 1, 1);
        i--;
    }
}

console.log(numbers);