import { Router } from "express";
const indexRouter = Router();
import commentRouter from "./comment.route"

indexRouter.use("/comment", commentRouter)
export default indexRouter;