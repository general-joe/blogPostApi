import { Router } from "express";
import user from "./user";
import category from "./category";

const appRouter = Router();
appRouter.use("/categories", category);
appRouter.use("/users", user);

export default appRouter;
