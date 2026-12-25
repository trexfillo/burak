import express from "express"
import restaurantController from "./controllers/restaurant.controller";

const routerAdmin = express.Router();

routerAdmin.get("/", restaurantController.goHome);
routerAdmin.get("/login", restaurantController.goLogin);
routerAdmin.get("/signup", restaurantController.goSignup);

export default routerAdmin;