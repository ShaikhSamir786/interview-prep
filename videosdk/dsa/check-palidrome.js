// Check Palindrome
// Compare
// first == last
// second == second last

const str1 = "ssmadam";

function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false; // mismatch found, not a palindrome
        }
        left++;
        right--;
    }

    return true; // all pairs matched
}

console.log(isPalindrome(str1)); // true