import config from "../shared/config.js";

export default class AuthenticatedModel {
    isAuthenticated() {
        return !!localStorage.getItem(config.JWT_STORE_KEY);
    }
}