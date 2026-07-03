// 10. Anagram
// Question: "listen" vs "silent" -> true
// Logic: Both should have same character frequency.
// If every character count matches -> Anagram

function isAnagram(str1, str2) {
    // Quick check: different lengths can't be anagrams
    if (str1.length !== str2.length) {
        return false;
    }

    const freq = {};

    // Count frequency of each char in str1
    for (let i = 0; i < str1.length; i++) {
        const char = str1[i];
        freq[char] = (freq[char] || 0) + 1;
    }

    // Decrease frequency for each char in str2
    for (let i = 0; i < str2.length; i++) {
        const char = str2[i];
        if (!freq[char]) {
            return false; // char missing or already used up -> not an anagram
        }
        freq[char]--;
    }

    return true; // all counts matched and cancelled out to zero
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world"));   // false