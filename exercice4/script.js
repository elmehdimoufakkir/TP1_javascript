function calculer() {
    let totalSecondes =
        (+h1.value * 3600 + +m1.value * 60 + +s1.value) +
        (+h2.value * 3600 + +m2.value * 60 + +s2.value) +
        (+h3.value * 3600 + +m3.value * 60 + +s3.value);

    let jours = Math.floor(totalSecondes / 86400);
    totalSecondes %= 86400;

    let heures = Math.floor(totalSecondes / 3600);
    totalSecondes %= 3600;

    let minutes = Math.floor(totalSecondes / 60);
    let secondes = totalSecondes % 60;

    j.value = jours;
    h.value = heures;
    m.value = minutes;
    s.value = secondes;
}

function effacer() {
    document.querySelectorAll("input").forEach(i => i.value = "");
}
