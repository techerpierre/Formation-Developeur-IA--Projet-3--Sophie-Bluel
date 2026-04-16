import { CategoryChangedEvent } from "../shared/events.js"

export default class CategoryController {
    model = null;
    view = null;
    activeCategory = -1;

    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.model.listCategories().then(categories => {
            this.view.displayCategories([
                { id: -1, name: "Tous" },
                ...categories,
            ]);
            this.view.setActiveCategory(this.activeCategory);
            this.view.bindChangeCategory(this.handleChangeCategory.bind(this));
        });

        if (this.model.isAuthenticated()) {
            this.view.disableCategories();
        }
    }

    handleChangeCategory(categoryId) {
        this.activeCategory = categoryId;
        this.view.setActiveCategory(this.activeCategory);

        const nullaleCategoryId = categoryId >= 0 ? categoryId : null;

        window.dispatchEvent(new CategoryChangedEvent({
            detail: {
                categoryId: nullaleCategoryId,
            },
        }));
    }
}