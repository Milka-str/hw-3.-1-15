const source = [];

for (let i = 0; i < 10; i++) {
  source.push(Math.floor(Math.random() * 11));
}

const evens = source.filter(x => x % 2 === 0);

console.log(source);
console.log(evens);