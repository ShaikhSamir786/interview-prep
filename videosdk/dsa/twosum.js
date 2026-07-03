// Two Sum
// target = 5

// Logic 1 = Brute Force: Check every pair.
// Logic 2 = HashMap: For every number, find (target - current)

const arr = [1, 2, 3, 4, 5];
const target = 5;

// ---------- Logic 1: Brute Force ----------
function twoSumBrute(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]]; // or [i, j] for indices
            }
        }
    }
    return []; // no pair found
}

console.log(twoSumBrute(arr, target)); // [1, 4]

// ---------- Logic 2: HashMap ----------
function twoSumHashMap(arr, target) {
    const seen = new Set();

    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];

        if (seen.has(complement)) {
            return [complement, arr[i]];
        }
        seen.add(arr[i]);
    }
    return []; // no pair found
}

console.log(twoSumHashMap(arr, target)); // [1, 4]