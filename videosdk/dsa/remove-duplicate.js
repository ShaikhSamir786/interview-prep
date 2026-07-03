// Remove Duplicates
// logic - store unique values.

const arr = [1, 2, 2, 3, 4, 4];
let n = arr.length;

function removeDuplicates(arr) {
    const seen = new Set();

// set() - duplicate store nahi karta
// add() - add karta hai
// has() - check karta hai
 

    for (let i = 0; i < arr.length; i++) {
        seen.add(arr[i]); // Set automatically ignores duplicates
    }
    return [...seen]; // convert back to array
}

console.log(removeDuplicates(arr)); // [1, 2, 3, 4]


// without set 

// Remove Duplicates (without Set)
// logic - use an object to track seen values.

const arr2 = [1, 2, 2, 3, 4, 4];
let n2 = arr.length;

function removeDuplicates2(arr2) {
    const seen = {};
    const result = [];

    for (let i = 0; i < arr2.length; i++) {
        if (!seen[arr2[i]]) {       // not seen before
            seen[arr2[i]] = true;   // mark as seen
            result.push(arr2[i]);   // keep it
        }
    }

    return result;
}

console.log(removeDuplicates2(arr2)); // [1, 2, 3, 4]