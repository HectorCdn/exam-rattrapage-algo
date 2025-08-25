function intersection(tab1, tab2) {
  let copie = [...tab2];
  let resultat = [];

  for (let elem of tab1) {
    let index = copie.indexOf(elem);
    if (index !== -1) {
      resultat.push(elem);
      copie.splice(index, 1);
    }
  }

  return resultat;
}

console.log(intersection([1, 2, 3], [2, 3, 4])); // Résultat attendu : [2, 3]
console.log(intersection([2, 2], [2, 2]));       // Résultat attendu : [2, 2]
console.log(intersection([1, 2, 2, 3], [2, 2, 4])); // Résultat attendu : [2, 2]
