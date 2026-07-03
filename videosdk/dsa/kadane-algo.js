// 22. Kadane's Algorithm ⭐⭐⭐⭐⭐
// Question: Find maximum subarray sum.
// [-2,1,-3,4,-1,2,1,-5,4] -> 6 (subarray [4,-1,2,1])

// Logic:
// Keep adding numbers.
// If sum becomes negative -> throw it away, start fresh.
// Maintain maximum.

const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

function maxSubArray(arr) {
    let currentSum = arr[0];
    let maxSum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        // if currentSum is negative, throw it away and start fresh from arr[i]
        // otherwise, keep adding
        currentSum = Math.max(arr[i], currentSum + arr[i]);

        // maintain maximum seen so far
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}

console.log(maxSubArray(arr)); // 6