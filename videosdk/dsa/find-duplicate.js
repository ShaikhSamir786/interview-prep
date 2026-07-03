// Find Duplicate
// Logic 1 (Hash Map) - Keep storing seen numbers.

const arr = [1, 2, 3, 4, 10 , 2];
let n = arr.length;

function findDuplicate(arr) {
    const seen = new Set();

// set() - duplicate store nahi karta
// add() - add karta hai
// has() - check karta hai
 
    for (let i = 0; i < arr.length; i++) {
        if (seen.has(arr[i])) {
            return arr[i] ; // duplicate found
        }
        seen.add(arr[i]);
    }

    return "No duplicate found"; // no duplicate found
}

console.log(findDuplicate(arr)); 