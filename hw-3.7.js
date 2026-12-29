const arr6 = [9, 8, 7, 6, 5];

const guess = prompt('Угадайте число из массива:');

if (arr6.includes(Number(guess))) {
  alert('Угадал');
} else {
  alert('Не угадал');
}