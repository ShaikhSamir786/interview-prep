//  *******
//   *****
//    ***
//     *

let n = 4;

for (let i = n; i >= 1; i--) {
  let row = "";
  
  // leading spaces
  for (let s = 1; s <= n - i; s++) {
    row += " ";
  }
  
  // stars
  for (let j = 1; j <= 2 * i - 1; j++) {
    row += "*";
  }

  console.log(row);
}
