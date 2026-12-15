let numbers = [12, 45, 7, 89, 34, 56];

let largest = numbers[0];
let secondLargest = -Infinity;

for (let i = 1; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        secondLargest = largest;
        largest = numbers[i];
    } 
    else if (numbers[i] > secondLargest && numbers[i] !== largest) {
        secondLargest = numbers[i];
    }

}

console.log("Largest:", largest);
console.log("Second Largest:", secondLargest);