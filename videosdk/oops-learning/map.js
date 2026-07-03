const freq = new Map();

let arr = [1, 2, 2, 3, 3, 3];

for (let num of arr) {
    freq.set(num, (freq.get(num) || 0) + 1);
}

console.log(freq); // 1→1, 2→2, 3→3