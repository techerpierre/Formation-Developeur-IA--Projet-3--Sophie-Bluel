import LoginModel from "./models/login.model.js";
import LoginView from "./views/login.view.js";
import LoginController from "./controllers/login.controller.js";

const loginModel = new LoginModel();
const loginView = new LoginView();

new LoginController(loginModel, loginView);