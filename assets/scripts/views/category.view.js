const CATEGORY_ID_DATA_TAG_NAME = "data-category-id";
const CATEGORY_ACTIVE_CLASS_NAME = "active";
const CATEGORIES_DISABLED_CLASS_NAME = "disabled";

export default class CategoryView {
    categories = null;
    categoryTemplate = null;

    constructor() {
        this.categories = document.getElementById("categories");
        this.categoryTemplate = document.getElementById("categoryTemplate");
    }

    displayCategory(category) {
        const categoryElement = document.importNode(this.categoryTemplate.content, true).firstElementChild;

        categoryElement.innerText = category.name;
        categoryElement.setAttribute(CATEGORY_ID_DATA_TAG_NAME, category.id);

        this.categories.appendChild(categoryElement);
    }

    displayCategories(categories) {
        this.categories.replaceChildren();
        categories.forEach((category) => this.displayCategory(category));
    }

    disableCategories() {
        this.categories.classList.add(CATEGORIES_DISABLED_CLASS_NAME);
    }

    setActiveCategory(categoryId) {
        const categoryElements = this.categories.querySelectorAll(".category-button");
        const newActiveCategory = this.categories.querySelector(`.category-button[${CATEGORY_ID_DATA_TAG_NAME}="${categoryId}"]`);        

        categoryElements.forEach(categoryElement => {
            categoryElement.classList.remove(CATEGORY_ACTIVE_CLASS_NAME);
        });

        newActiveCategory.classList.add(CATEGORY_ACTIVE_CLASS_NAME);
    }

    bindChangeCategory(handler) {
        Array.from(this.categories.querySelectorAll(".category-button")).forEach(categoryElement => {
            categoryElement.addEventListener("click", () => {
                const categoryId = parseInt(categoryElement.getAttribute(CATEGORY_ID_DATA_TAG_NAME));
                handler(categoryId);
            });
        });
    }
}