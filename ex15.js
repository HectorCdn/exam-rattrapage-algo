function compterVoyelles(texte) {
	texte = texte.toLowerCase();
    const voyelles = ['a', 'e', 'i', 'o', 'u', 'y'];
    let nbVoyelles = 0;
 
    for (let lettre of texte) {
        if (voyelles.includes(lettre)) {
            nbVoyelles ++;
        }
    }
    return nbVoyelles;
}
console.log(compterVoyelles("Abracadabra")); // Résultat attendu : 5
console.log(compterVoyelles("Zeubi la mouche")); // Résultat attendu : 