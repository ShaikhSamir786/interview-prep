// 21. Rotate Array
// Example: [1,2,3,4,5] rotate right by 2 -> [4,5,1,2,3]

// Logic: Split into two parts.
// [1,2,3] and [4,5]
// Join: [4,5] + [1,2,3]

const arr = [1, 2, 3, 4, 5];
const k = 2;

function rotateRight(arr, k) {
    const n = arr.length;
    k = k % n; // handle k > n

    const firstPart = arr.slice(0, n - k);  // [1,2,3]
    const secondPart = arr.slice(n - k);    // [4,5]

    return secondPart.concat(firstPart);    // [4,5] + [1,2,3]
}

console.log(rotateRight(arr, k)); // [4, 5, 1, 2, 3]