import { Router } from "express";

const appRouter = Router();
import user from "./user"
import category from "./category"
appRouter.use('/category',category)
appRouter.use('/user',user)
export default appRouter;
