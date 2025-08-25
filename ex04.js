function compterMots(phrase) {
  if (!phrase) return 0;
  return phrase.trim().split(/\s+/).length;
}

console.log(compterMots("Bonjour tout le monde")); // Résultat attendu : 4
console.log(compterMots("   Bonjour   le   monde   ")); // Résultat attendu : 3
console.log(compterMots("")); // Résultat attendu : 0
