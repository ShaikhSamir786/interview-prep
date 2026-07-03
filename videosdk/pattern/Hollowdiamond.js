//    *
//   * *
//  *   *
// *     *
//  *   *
//   * *
//    *


let n = 4;

// Upper half
for (let i = 1; i <= n; i++) {
  let row = "";

  // spaces
  for (let s = 1; s <= n - i; s++) {
    row += " ";
  }

  // stars (hollow logic)
  for (let j = 1; j <= 2 * i - 1; j++) {
    if (j === 1 || j === 2 * i - 1) {
      row += "*";
    } else {
      row += " ";
    }
  }

  console.log(row);
}

// Lower half
for (let i = n - 1; i >= 1; i--) {
  let row = "";

  // spaces
  for (let s = 1; s <= n - i; s++) {
    row += " ";
  }

  // stars (same hollow logic)
  for (let j = 1; j <= 2 * i - 1; j++) {
    if (j === 1 || j === 2 * i - 1) {
      row += "*";
    } else {
      row += " ";
    }
  }

  console.log(row);
}