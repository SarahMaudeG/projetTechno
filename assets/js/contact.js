document.getElementById("contactForm").addEventListener("submit", function(evt) {
    evt.preventDefault();

    let isValid = true;

    document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

    const name = document.getElementById("name").value.trim();
    if (name === "") 
    {
        document.getElementById("error-name").textContent = "Le nom est obligatoire.";
        isValid = false;
    }

    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[A-Za-zà-ü0-9.-_]+@[A-Za-z]+\.[a-z]+$/;
    if (email === "") 
    {
        document.getElementById("error-email").textContent = "L'email est obligatoire.";
        isValid = false;
    } else if (!emailRegex.test(email)) 
    {
        document.getElementById("error-email").textContent = "Veuillez entrer un email valide.";
        isValid = false;
    }

    const message = document.getElementById("message").value.trim();
    if (message === "") 
    {
        document.getElementById("error-message").textContent = "Le message est obligatoire.";
        isValid = false;
    }

    if (isValid) 
    {
        alert("Formulaire envoyé avec succès !");
        document.getElementById("contactForm").reset();
    }
});
