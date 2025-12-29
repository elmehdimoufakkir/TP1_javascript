function trier(tab) {
    return tab.sort(function(a, b) {
        return a - b;
    });
}

function afficherResultat() {
    let valeur = document.getElementById("numbers").value;
    let tableau = valeur.split(",").map(Number);
    let resultat = trier(tableau);
    document.getElementById("resultat").textContent = "Tableau trié : " + resultat.join(", ");
}
