import express from "express";
import user_routes from "./user.js";
import permission_routes from "./permission_routes.js";
import task_routes from "./task_routes.js";
const api_route = express.Router();

api_route.use('/user',user_routes);
api_route.use("/permission",permission_routes);
api_route.use("/task",task_routes);
export default api_route;