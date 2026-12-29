function onlyNegative(arr) {
  return arr.filter(x => x < 0);
}

const negativeNumbers = onlyNegative([3, -2, 7, -5, 0, -1, 4]);

console.log(negativeNumbers);