import express from "express"

const routerAdmin = express.Router();

routerAdmin.get("/");
routerAdmin.get("/login");
routerAdmin.get("/signup");

export default routerAdmin;