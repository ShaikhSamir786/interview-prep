//    *
//   ***
//  *****
// *******
//  *****
//   ***
//    *

// A diamond is made of two pyramids:

// Upper pyramid (increasing)
// Lower inverted pyramid (decreasing)

let n = 4;

// Upper pyramid
for (let i = 1; i <= n; i++) {
  let row = "";

  // spaces
  for (let s = 1; s <= n - i; s++) {
    row += " ";
  }

  // stars
  for (let j = 1; j <= 2 * i - 1; j++) {
    row += "*";
  }

  console.log(row);
}

// Lower inverted pyramid
for (let i = n - 1; i >= 1; i--) {
  let row = "";

  // spaces
  for (let s = 1; s <= n - i; s++) {
    row += " ";
  }

  // stars
  for (let j = 1; j <= 2 * i - 1; j++) {
    row += "*";
  }

  console.log(row);
}