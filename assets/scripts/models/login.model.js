import apiClient from "../shared/api.js";
import config from "../shared/config.js";

export default class Login {
    async login(payload) {
        const result = await apiClient.post("/users/login", {
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        localStorage.setItem(config.JWT_STORE_KEY, result.token);
    }
}