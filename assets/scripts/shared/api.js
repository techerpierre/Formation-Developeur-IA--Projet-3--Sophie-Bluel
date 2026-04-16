import config from "./config.js"

const NotFoundException = new Error("not_found_exceptions");
const Unauthorized = new Error("unauthorized_exceptions");
const BadRequest = new Error("bad_request");
const UnhandledError = new Error("unhandled_error");

const errorsMap = new Map()
    .set(404, NotFoundException)
    .set(401, Unauthorized)
    .set(400, BadRequest);

class ApiClient {
    async request(endpoint, options={}) {
        const token = localStorage.getItem(config.JWT_STORE_KEY);

        const defaultHeaders = {
            ...(token ? {
                "Authorization": "Bearer " + token
            } : undefined),
        };

        const fetchConfig = {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers,
            },
        };

        const response = await fetch(config.API_URL + endpoint, fetchConfig);

        if (!response.ok) {
            throw new this.getErrorFromStatus(response.status);
        }

        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            return response.json();
        }

        return null;
    }

    async get(endpoint, options={}) {
        return this.request(endpoint, {
            method: "GET",
            ...options,
        });
    }

    async post(endpoint, options={}) {
        return this.request(endpoint, {
            method: "POST",
            ...options,
        });
    }

    async put(endpoint, options={}) {
        return this.request(endpoint, {
            method: "PUT",
            ...options,
        });
    }

    async patch(endpoint, options={}) {
        return this.request(endpoint, {
            method: "PATCH",
            ...options,
        });
    }

    async delete(endpoint, options={}) {
        return this.request(endpoint, {
            method: "DELETE",
            ...options,
        });
    }

    getErrorFromStatus(status) {
        if (!errorsMap.has(status)) {
            return UnhandledError;
        }
        return errorsMap.get(status);
    }
}

export default new ApiClient();