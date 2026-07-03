// Missing Number
// Expected Sum = n(n+1)/2
// Actual Sum = sum of array elements
// Difference = missing number

const arr = [1, 2, 4, 5]; // missing 3
const n = 5; // numbers should be 1 to 5

function findMissingNumber(arr, n) {
    const expectedSum = (n * (n + 1)) / 2;

    let actualSum = 0;
    for (let i = 0; i < arr.length; i++) {
        actualSum += arr[i];
    }

    return expectedSum - actualSum;
}

console.log(findMissingNumber(arr, n)); // 3


// another logiv 

const findMissingNumber = (arr, n) =>
    (n * (n + 1)) / 2 - arr.reduce((sum, val) => sum + val, 0);

console.log(findMissingNumber(arr, n)); // 3