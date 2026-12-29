const arr9 = [];

for (let i = 0; i < 6; i++) {
  arr.push(Math.floor(Math.random() * 10) + 1);
}

const sum = arr9.reduce((acc, x) => acc + x, 0);
const average = sum / arr.length;

console.log(arr9);
console.log(average);