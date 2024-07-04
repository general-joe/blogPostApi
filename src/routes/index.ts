import { Router } from "express";
const appRouter = Router();
import commentRouter from "./comment.route"

appRouter.use("/comment", commentRouter)
export default appRouter;
