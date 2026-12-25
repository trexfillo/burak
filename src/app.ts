import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./routerAdmin";

/** 1-ENTRANCE **/
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended:true }));
app.use(express.json());

/** 2-SESSIONS **/
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 3-VIEWS **/

/** 4-ROUTES **/
app.use("/admin", routerAdmin); // SSR => EJS
app.use("/", router);           // SPA => React

export default app;