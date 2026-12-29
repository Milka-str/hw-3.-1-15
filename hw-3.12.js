function wordLengths(words) {
  return words.map(w => w.length);
}

const wordLengthsResult = wordLengths(['кот', 'собака', 'птица']);

console.log(wordLengthsResult);