// 23. Majority Element
// Question: [2,2,1,2,3,2,2] -> 2 (appears more than n/2 times)

// Logic: HashMap or Boyer-Moore Voting Algorithm.

const arr2 = [2, 2, 1, 2, 3, 2, 2];

// ---------- Logic 1: HashMap ----------
function majorityElementHashMap(arr) {
    const freq = {};
    const n = arr.length;

    for (let i = 0; i < n; i++) {
        freq[arr[i]] = (freq[arr[i]] || 0) + 1;
        if (freq[arr[i]] > n / 2) {
            return arr[i]; // found majority element
        }
    }
    return -1; // no majority element
}

console.log(majorityElementHashMap(arr2)); // 2

// ---------- Logic 2: Boyer-Moore Voting Algorithm ----------
function majorityElementBoyerMoore(arr) {
    let candidate = null;
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (count === 0) {
            candidate = arr[i]; // pick a new candidate
        }
        count += (arr[i] === candidate) ? 1 : -1;
    }

    return candidate;
}

console.log(majorityElementBoyerMoore(arr2)); // 2