// moves all zeros to the end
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



let left = 0;

for (let right = 0; right < numbers.length; right++) {
    if (numbers[right] !== 0) {
        if (numbers[left] === 0) {
            let temp = numbers[left];
            numbers[left] = numbers[right];
            numbers[right] = temp;
        }

        left++;
    }
}

console.log(numbers);