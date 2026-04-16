import { CategoryChangedEvent } from "../shared/events.js"

const WORK_IMAGE_MAX_SIZE = 4_000_000;

export default class WorkController {
    model = null;
    view = null;
    categoryModel = null;

    constructor(model, view, categoryModel) {
        this.model = model;
        this.view = view;
        this.categoryModel = categoryModel;

        this.model.listWorks().then((works) => {
            this.view.displayWorks(works);
            this.view.displayDeletableWorks(works);
            this.view.bindOnDeleteWork(this.handleDeleteWork.bind(this));
        });

        this.switchtoFileUploadDefault();

        this.categoryModel.listCategories().then((categories) => {
            this.view.displayCategorySelectOptions(categories);
        });

        this.view.bindOnCreateWorkFormFilled(this.handeCreateWorkFormFilled.bind(this));
        this.view.bindOnCreateWorkFormSubmit(this.handleCreateWorkFormSubmit.bind(this));

        this.listenCategoryChanged();
    }

    switchtoFileUploadDefault() {
        this.view.switchToFileUploadDefault();
        this.view.bindOnOpenFiles(this.handleOpenFiles.bind(this));
        this.view.bindOnFileUploaded(this.handleFileUploaded.bind(this));
    }

    handleOpenFiles() {
        this.view.openFiles();
    }

    handleFileUploaded(file) {
        if (file.size > WORK_IMAGE_MAX_SIZE) {
            this.view.resetFileUploadInput();
            this.view.displayFileOversizeError();
            return;
        }
        
        this.view.clearOnOpenFiles();
        this.view.clearOnFileUploaded();
        
        this.view.switchToFileUploadUploaded(file);
    }

    handeCreateWorkFormFilled(filled) {
        if (filled) {
            this.view.enableCreateWorkFormSubmit();
        } else {
            this.view.disableCreateWorkFormSubmit();
        }
    }

    handleCreateWorkFormSubmit(data) {
        this.model.addWork(data).then(() => {
            this.model.listWorks().then((works) => {
                this.view.displayWorks(works);
                this.view.displayDeletableWorks(works);
                this.view.bindOnDeleteWork(this.handleDeleteWork.bind(this));
                this.view.closeCreateWorkForm();
                this.switchtoFileUploadDefault();
            });
        });
    }

    handleDeleteWork(workId) {
        this.model.deleteWork(workId).then(() => {
            this.model.listWorks().then((works) => {
                this.view.displayWorks(works);
                this.view.displayDeletableWorks(works);
                this.view.bindOnDeleteWork(this.handleDeleteWork.bind(this));
            });
        });
    }

    listenCategoryChanged() {
        window.addEventListener(CategoryChangedEvent.eventName, (event) => {
            const categoryFilter = event.detail.categoryId;

            this.model.listWorks(categoryFilter).then(works => {
                this.view.displayWorks(works);
            });
        });
    }
}