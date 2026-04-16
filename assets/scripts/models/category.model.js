import apiClient from "../shared/api.js";
import AuthenticatedModel from "./authenticated.model.js";

export default class CategoryModel extends AuthenticatedModel {
    localCategories = [];

    async listCategories() {
        if (this.localCategories.length === 0) {
            this.localCategories = await apiClient.get("/categories");
        }

        return [...this.localCategories];
    }
}