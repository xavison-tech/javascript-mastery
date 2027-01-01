// Check if an array is sorted

let numbers = [10, 20, 30, 40, 50];



let isSorted = true;

for (let i = 1; i < numbers.length; i++) {

    if (numbers[i] < numbers[i - 1]) {
        isSorted = false;
        break;
    }

}

if (isSorted) {
    console.log("Array is sorted");
} else {
    console.log("Array is not sorted");
}