const EDIT_MODE_DISABLED_CLASS_NAME = "disabled";

export default class EditModeView {
    editModeBanner = null;
    openEditWorksPopoverButton = null;
    editWorksPopover = null;
    createWorkPopover = null;
    goToCreateWorkButton = null;
    backToEditWorksButton = null;
    loginLink = null;

    constructor() {
        this.editModeBanner = document.getElementById("editModeBanner");
        this.openEditWorksPopoverButton = document.getElementById("openEditWorksPopoverButton");
        this.editWorksPopover = document.getElementById("editWorksPopover");
        this.createWorkPopover = document.getElementById("createWorkPopover");
        this.goToCreateWorkButton = document.getElementById("goToCreateWorkButton");
        this.backToEditWorksButton = document.getElementById("backToEditWorksButton");
        this.loginLink = document.getElementById("loginLink");
    }

    enableEditMode() {
        this.editModeBanner.classList.remove(EDIT_MODE_DISABLED_CLASS_NAME);
        this.openEditWorksPopoverButton.classList.remove(EDIT_MODE_DISABLED_CLASS_NAME);
        this.loginLink.innerText = "logout";
    }

    goToCreateWork() {
        this.editWorksPopover.hidePopover();
        this.createWorkPopover.showPopover();
    }

    backToEditWorks() {
        this.createWorkPopover.hidePopover();
        this.editWorksPopover.showPopover();
    }

    bindGoToCreateWork(handler) {
        this.goToCreateWorkButton.addEventListener("click", () => {
            handler();
        });
    }

    bindBackToEditWorks(handler) {
        this.backToEditWorksButton.addEventListener("click", () => {
            handler();
        });
    }

    bindLogoutClicked(handler) {
        this.loginLink.addEventListener("click", (event) => {
            event.preventDefault();
            handler();
        });
    }
}