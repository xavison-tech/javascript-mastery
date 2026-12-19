let numbers = [0, 1, 0, 3, 12];

let left = 0;

for (let right = 0; right < numbers.length; right++) {
    if (numbers[right] !== 0) {
        let temp = numbers[left];
        numbers[left] = numbers[right];
        numbers[right] = temp;

        left++;
    }
}

console.log(numbers);