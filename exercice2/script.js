function verifierEmail() {
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    let regex = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]+$/;

    if (regex.test(email)) {
        message.style.color = "green";
        message.textContent = "Email valide";
    } else {
        message.style.color = "red";
        message.textContent = "Email invalide";
    }
}
