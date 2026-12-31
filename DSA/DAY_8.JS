
// Find missingNumber

let numbers = [1, 2, 4, 5];

let n = numbers.length + 1;

let expectedSum = (n * (n + 1)) / 2;

let actualSum = 0;

for (let i = 0; i < numbers.length; i++) {
    actualSum += numbers[i];
}

let missingNumber = expectedSum - actualSum;

console.log(missingNumber);
