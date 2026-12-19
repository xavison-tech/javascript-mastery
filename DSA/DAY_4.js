let numbers = [1, 2, 4, 6, 8, 9];
let target = 10;

let left = 0;
let right = numbers.length - 1;

while (left < right) {
    let sum = numbers[left] + numbers[right];

    if (sum === target) {
        console.log(numbers[left], numbers[right]);
        break;
    }
    else if (sum < target) {
        left++;
    }
    else {
        right--;
    }
}