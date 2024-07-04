import { Router } from "express";
import postRoute from "./post";
import channelRoute from "./channel";
import categoryRouter from "./category";
import commentRouter from "./comment";
import userRouter from "./user";
import reactionRoute from "./reaction";
const appRouter = Router();
appRouter.use("/categories", categoryRouter);
appRouter.use("/users", userRouter);

appRouter.use("/posts", postRoute);
appRouter.use("/channels", channelRoute);

appRouter.use("/comments", commentRouter);
appRouter.use("/reactions", reactionRoute);
export default appRouter;
