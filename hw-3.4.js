const outer = [];

for (let i = 0; i < 3; i++) {
  const inner = [];
  for (let j = 0; j < 3; j++) {
    inner.push(1);
  }
  outer.push(inner);
}

console.log(outer);