const arr7 = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10) + 1);

for (let i = 0; i < arr7.length - 1; i++) {
  console.log(arr7[i] + arr7[i + 1]);
}