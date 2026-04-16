import config from "../shared/config.js";

export default class EditModeController {
    model = null;
    view = null;

    constructor(model, view) {
        this.model = model;
        this.view = view;

        if (this.model.isAuthenticated()) {
            this.view.enableEditMode();
            this.view.bindGoToCreateWork(this.handleGoToCreateWork.bind(this));
            this.view.bindBackToEditWorks(this.handleBackToEditWorks.bind(this));
            this.view.bindLogoutClicked(this.handleLogout.bind(this));
        }
    }

    handleGoToCreateWork() {
        this.view.goToCreateWork();
    }

    handleBackToEditWorks() {
        this.view.backToEditWorks();
    }

    handleLogout() {
        localStorage.removeItem(config.JWT_STORE_KEY);
        window.location.assign("/login.html");
    }
}