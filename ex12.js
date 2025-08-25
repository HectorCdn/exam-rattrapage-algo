function estChaine(valeur) {
  return typeof valeur === "string";
}

console.log(estChaine("bonjour")); // true
console.log(estChaine([1, 2, 3])); // false
