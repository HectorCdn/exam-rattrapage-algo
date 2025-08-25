function doublerElements(tab) {
  let resultat = [];
  for (let i = 0; i < tab.length; i++) {
    resultat.push(tab[i] * 2);
  }
  return resultat;
}

console.log(doublerElements([1, 2, 3])); // [2, 4, 6]
