arr = ['1', '2', '3', '2', '4', '5' , '1'];

function hasDuplicate(arr) {
    const set = new Set();

    for (let num of arr) {
        if (set.has(num)) {
            return num; // return the duplicate element
        }
        set.add(num);
    }

    return false;
}

hasDuplicate(arr);
console.log(hasDuplicate(arr));
// '2' '1'
