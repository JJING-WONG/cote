const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split("\n");

const [N, M] = input[0].split(" ").map(Number);
const board = input.slice(1);

let min = 64;

for (let i = 0; i < N - 7; i++) {
  for (let j = 0; j < M - 7; j++) {
    let countW = 0;
    let countB = 0;

    for (let row = i; row < i + 8; row++) {
      for (let col = j; col < j + 8; col++) {
        if ((row - i + col - j) % 2 === 0) {
          if (board[row][col] !== "W") {
            countW += 1;
          }
          if (board[row][col] !== "B") {
            countB += 1;
          }
        } else {
          if (board[row][col] !== "B") {
            countW += 1;
          }
          if (board[row][col] !== "W") {
            countB += 1;
          }
        }
      }
    }

    let count = Math.min(countW, countB);

    if (count < min) {
      min = count;
    }
  }
}

console.log(min);