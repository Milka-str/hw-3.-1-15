const arr5 = [9, 8, 7, 'a', 6, 5];

arr5.sort((a, b) => a - b);

const filtered = arr5.filter(x => x !== 'a');

console.log(filtered);