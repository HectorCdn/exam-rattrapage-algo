function motLePlusCourt(phrase) {
  return phrase.trim().split(/\s+/).reduce((min, mot) =>
    mot.length < min.length ? mot : min
  );
}

console.log(motLePlusCourt("Bonjour à tous et bienvenue")); // "à"