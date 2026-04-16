export default class LoginView {
    loginForm = null;

    constructor() {
        this.loginForm = document.getElementById("login");
    }

    bindSubmitLogin(handler) {
        this.loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const payload = {
                email: event.target["email"].value,
                password: event.target["password"].value,
            };

            handler(payload);
        });
    }

    displayLoginError() {
        alert("Email ou Mot de passe incorrecte.");
    }
}