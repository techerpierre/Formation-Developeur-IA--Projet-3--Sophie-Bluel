import WorkModel from "./models/work.model.js";
import CategoryModel from "./models/category.model.js";
import EditModeModel from "./models/edit-mode.model.js";

import WorkView from "./views/work.view.js";
import CategoryView from "./views/category.view.js";
import EditModeView from "./views/edit-mode.view.js";

import WorkController from "./controllers/work.controller.js";
import CategoryController from "./controllers/category.controller.js";
import EditModeController from "./controllers/edit-mode.controller.js";

const workModel = new WorkModel();
const categoryModel = new CategoryModel();
const editModeModel = new EditModeModel();

const workView = new WorkView();
const categoryView = new CategoryView();
const editModelView = new EditModeView();

new WorkController(workModel, workView, categoryModel);
new CategoryController(categoryModel, categoryView);
new EditModeController(editModeModel, editModelView);