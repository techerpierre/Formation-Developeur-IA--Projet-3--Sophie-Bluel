import config from "../shared/config.js";

export default class LoginController {
    model = null;
    view = null;

    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.view.bindSubmitLogin(this.handleSubmitLogin.bind(this));
    }

    handleSubmitLogin(payload) {
        this.model.login(payload).then(() => {
            window.location.assign("/index.html");
        }).catch(() => {
            this.view.displayLoginError();
        });
    }
}