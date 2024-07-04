import { Router } from "express";
import postRoute from "./post"
import channelRoute from "./channel";
const appRouter = Router();

appRouter.use("/post",postRoute )
appRouter.use("/channel", channelRoute)

export default appRouter;
