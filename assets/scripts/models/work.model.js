import apiClient from "../shared/api.js";

export default class WorkModel {
    localWorks = [];

    async listWorks(categoryFilter = null) {
        if (this.localWorks.length === 0) {
            this.localWorks = await apiClient.get("/works");
        }

        let works = [...this.localWorks];

        if (categoryFilter !== null) {
            works = works.filter(work => work.category.id === categoryFilter);
        }

        return works;
    }

    async addWork(newWork) {    
        const work = await apiClient.post("/works", {
            body: newWork,
        });

        this.localWorks.push(work);
    }

    async deleteWork(workId) {
        await apiClient.delete(`/works/${workId}`);
        this.localWorks = this.localWorks.filter((work) => work.id.toString() !== workId);
    }
}