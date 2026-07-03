// 18. Valid Parentheses ⭐⭐⭐⭐⭐
// Question: "()" "[]" "{}" "({[]})" -> valid
// Logic: Use Stack.
// Opening bracket -> push
// Closing bracket -> check top of stack matches -> pop
// If stack empty at the end -> Valid

function isValid(str) {
    const stack = [];
    const pairs = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (let i = 0; i < str.length; i++) {
        const char = str[i];

        if (char === '(' || char === '[' || char === '{') {
            stack.push(char); // opening bracket -> push
        } else {
            // closing bracket -> check top of stack matches
            if (stack.pop() !== pairs[char]) {
                return false; // mismatch or nothing to pop
            }
        }
    }

    return stack.length === 0; // stack empty -> valid
}

console.log(isValid("()"));       // true
console.log(isValid("[]"));       // true
console.log(isValid("{}"));       // true
console.log(isValid("({[]})"));   // true
console.log(isValid("(]"));       // false
console.log(isValid("([)]"));     // false
console.log(isValid("(("));       // false