import { Router } from "express";
const appRouter = Router();
import indexRouter from "./v1/index"
appRouter.use("/v1", indexRouter)

export default appRouter;
