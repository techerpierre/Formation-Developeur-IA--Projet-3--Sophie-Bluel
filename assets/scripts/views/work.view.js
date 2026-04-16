import { readAsDataURL } from "../shared/utils.js"

const WORK_ID_DATA_TAG_NAME = "data-work-id";

export default class WorkView {
    gallery = null;
    workTemplate = null;

    deletableWorks = null;
    deletableWorkTemplate = null;

    fileUpload = null;
    fileUploadDefaultTemplate = null;
    fileUploadUploadedTemplate = null;
    fileUploadButton = null;
    fileUploadInput = null;

    onOpenFileHandler = null;
    onFileUploadedHandler = null;

    currentUploadedFile = null;

    categorySelect = null;
    selectCategoryOptionTemplate = null;

    createWorkForm = null;
    createWorkFormSubmit = null;

    createWorkPopover = null;

    constructor() {
        this.gallery = document.getElementById("gallery");
        this.workTemplate = document.getElementById("workTemplate");

        this.deletableWorks = document.getElementById("deletableWorks");
        this.deletableWorkTemplate = document.getElementById("deletableWorkTemplate");

        this.fileUpload = document.getElementById("fileUpload");
        this.fileUploadDefaultTemplate = document.getElementById("fileUploadDefaultTemplate");
        this.fileUploadUploadedTemplate = document.getElementById("fileUploadUploadedTemplate");

        this.categorySelect = document.getElementById("category");
        this.selectCategoryOptionTemplate = document.getElementById("selectCategoryOptionTemplate");
    
        this.createWorkForm = document.getElementById("createWorkForm");
        this.createWorkFormSubmit = document.getElementById("createWorkFormSubmit");

        this.createWorkPopover = document.getElementById("createWorkPopover");

        this.createWorkForm.reset();
    }

    displayWork(work) {
        const workElement = document.importNode(this.workTemplate.content, true).firstElementChild;
        const workImg = workElement.querySelector(".work-img");
        const workCaption = workElement.querySelector(".work-caption");

        workImg.src = work.imageUrl;
        workImg.alt = work.title;
        workCaption.innerText = work.title;
        workElement.setAttribute(WORK_ID_DATA_TAG_NAME, work.id);

        this.gallery.appendChild(workElement);
    }

    displayDeletableWork(work) {
        const deletableWorkElement = document.importNode(this.deletableWorkTemplate.content, true).firstElementChild;
        const deletableWorkImg = deletableWorkElement.querySelector(".deletable-work-img");

        deletableWorkImg.src = work.imageUrl;
        deletableWorkImg.alt = work.title;
        deletableWorkElement.setAttribute(WORK_ID_DATA_TAG_NAME, work.id);
        
        this.deletableWorks.appendChild(deletableWorkElement);
    }

    displayWorks(works) {
        this.gallery.replaceChildren();
        works.forEach((work) => this.displayWork(work));
    }

    displayDeletableWorks(works) {
        this.deletableWorks.replaceChildren();
        works.forEach((work) => this.displayDeletableWork(work));
    }

    bindOnDeleteWork(handler) {
        Array.from(this.deletableWorks.querySelectorAll(".deletable-work"))
            .forEach((deletableWork) => {
                deletableWork.querySelector(".deletable-work-button").addEventListener("click", () => {                    
                    const workId = deletableWork.getAttribute(WORK_ID_DATA_TAG_NAME);
                    handler(workId);
                });
            });
    }

    switchToFileUploadDefault() {
        const fileUploadContent = document.importNode(this.fileUploadDefaultTemplate.content, true).firstElementChild;

        this.fileUpload.replaceChildren(fileUploadContent);

        this.fileUploadButton = document.getElementById("fileUploadButton");
        this.fileUploadInput = document.getElementById("fileUploadInput");
    }

    bindOnOpenFiles(handler) {
        this.onOpenFileHandler = (event) => {
            event.preventDefault();
            handler();
        }

        this.fileUploadButton.addEventListener("click", this.onOpenFileHandler);
    }

    clearOnOpenFiles() {
        this.fileUploadButton.removeEventListener("click", this.onOpenFileHandler);
    }

    openFiles() {
        this.fileUploadInput.click();
    }

    bindOnFileUploaded(handler) {
        this.onFileUploadedHandler = (event) => {
            const files = event.target.files;
            if (files.length > 0) {
                handler(files[0]);
            }
        }

        this.fileUploadInput.addEventListener("change", this.onFileUploadedHandler);
    }

    clearOnFileUploaded() {
        this.fileUploadInput.removeEventListener("change", this.onFileUploadedHandler);
    }

    switchToFileUploadUploaded(file) {
        const fileUploadContent = document.importNode(this.fileUploadUploadedTemplate.content, true).firstElementChild;
        const image = fileUploadContent.querySelector(".file-upload-preview");        

        this.fileUpload.replaceChildren(fileUploadContent);

        readAsDataURL(file).then((base64Image) => {
            image.src = base64Image;
        })
    }

    displayCategorySelectOption(category) {
        const optionElement = document.importNode(this.selectCategoryOptionTemplate.content, true).firstElementChild;

        optionElement.value = category.id;
        optionElement.innerText = category.name;

        this.categorySelect.appendChild(optionElement);
    }

    displayCategorySelectOptions(categories) {
        this.categorySelect.replaceChildren();
        categories.forEach((category) => this.displayCategorySelectOption(category));
    }

    bindOnCreateWorkFormFilled(handler) {
        this.createWorkForm.addEventListener("change", () => {
            const formData = new FormData(this.createWorkForm);
            const data = Object.fromEntries(formData.entries());

            const isFileFilled = !!data.image && data.image.name !== "" && data.image.size > 0;
            const isTitleFilled = !!data.title && data.title.trim() !== "";
            const isCategoryFilled = !!data.category && data.category.trim() !== "";

            handler(isFileFilled && isTitleFilled && isCategoryFilled);
        });
    }

    enableCreateWorkFormSubmit() {
        this.createWorkFormSubmit.disabled = false;
    }
    
    disableCreateWorkFormSubmit() {
        this.createWorkFormSubmit.disabled = true;
    }

    bindOnCreateWorkFormSubmit(handler) {
        this.createWorkForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const formData = new FormData(this.createWorkForm);
            handler(formData);
        });
    }

    resetFileUploadInput() {
        this.fileUploadInput.value = "";
    }

    closeCreateWorkForm() {
        this.createWorkForm.reset();
        this.createWorkPopover.hidePopover();
    }

    displayFileOversizeError() {
        alert("L'image selectionné est trop grande");
    }
}