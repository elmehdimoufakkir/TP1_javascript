const correctAnswers = {
    q1: ["b"],
    q2: ["html", "css", "js"],
    q3: ["js"],
    q4: ["number", "string", "boolean"],
    q5: ["window", "document", "console"]
};

// Initialiser le QCM
function initQCM() {
    document.getElementById("qcmForm").reset();
}

// Fenêtre corrigé
function showCorrection() {
    let win = window.open("", "", "width=600,height=500");
    let html = "<h2>Corrigé du QCM</h2>";

    for (let q in correctAnswers) {
        html += `<p><strong>${q.toUpperCase()} :</strong> `;
        correctAnswers[q].forEach(r => {
            html += `<span style="color:green; text-decoration:underline;">${r}</span> `;
        });
        html += "</p>";
    }

    win.document.body.innerHTML = html;
    win.resizeTo(win.document.body.scrollWidth + 40, win.document.body.scrollHeight + 40);
}

// Résultat du test
function showResult() {
    let result = "";
    let form = document.getElementById("qcmForm");

    for (let q in correctAnswers) {
        let userAnswers = [];
        let inputs = form.querySelectorAll(`[name="${q}"]`);

        inputs.forEach(input => {
            if (input.checked) userAnswers.push(input.value);
        });

        let correct = JSON.stringify(userAnswers.sort()) === JSON.stringify(correctAnswers[q].sort());

        result += `<p>La réponse de ${q.toUpperCase()} est ${correct ? 
            "<span style='color:green;'>correcte</span>" : 
            "<span style='color:red;'>incorrecte</span>"}</p>`;
    }

    let win = window.open("", "", "width=500,height=400");
    win.document.body.innerHTML = "<h2>Résultat</h2>" + result;
    win.resizeTo(win.document.body.scrollWidth + 40, win.document.body.scrollHeight + 40);
}
