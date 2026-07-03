// Count Frequency
// Logic
// HashMap
// if exists -> count++
// else -> count = 1

const string = "Count Frequency";

function countFrequency(str) {
    const freq = {};

    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (freq[char]) {
            freq[char]++;
        } else {
            freq[char] = 1;
        }
    }

    return freq;
}

console.log(countFrequency(string));