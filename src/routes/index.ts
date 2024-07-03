import { Router } from "express";

const appRouter = Router();
import user from "./user"
appRouter.use('/user',user)
export default appRouter;
