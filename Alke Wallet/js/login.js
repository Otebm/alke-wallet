document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const adminEmail = "admin@wallet.com";
    const adminPassword = "admin123";

    form.addEventListener("submit", e => {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) return alert("Completa todos los campos");

        if (email === adminEmail && password === adminPassword) {
            window.location.href = "dashboard.html";
        } else {
            alert("Credenciales incorrectas");
        }       
    });
});
