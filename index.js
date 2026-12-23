function orderWords (str) {
  let words = [];
  let arrOfWords = str.split(" ");
  for (let i = 0; i < arrOfWords.length; i++ ) {
    words.push("");
  }
  for (let i = 0; i < arrOfWords.length; i++) {
    for (let j = 0; j < arrOfWords[i].length; j++) {
      if (!isNaN(arrOfWords[i][j])) {
        words[arrOfWords[i][j] - 1] = arrOfWords[i];
      }
    }
  }
  return words.join(" "); 
}

console.log(orderWords ("4of Fo1r pe6ople g3ood th5e the2"));

//======================================================================
/* function orderWords(sentence) {
 
  if (sentence === '') {
    return '';
  }

  
  const words = sentence.split(' ');
  const ordered = [];

  
  for (let i = 0; i < words.length; i++) {
   
    const word = words[i];
    const match = word.match(/\d/);
    const position = Number(match[0]) - 1;
    ordered[position] = word;
  }

  
  return ordered.join(' ');
} */