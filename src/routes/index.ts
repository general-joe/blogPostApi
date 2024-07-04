import { Router } from "express";
import categoryRouter from "./category";
import userRouter from "./user";
const appRouter = Router();
appRouter.use("/categories", categoryRouter);
appRouter.use("/users", userRouter);

export default appRouter;
