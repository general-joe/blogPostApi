import { Router } from "express";
import postRoute from "./post";
import channelRoute from "./channel";
import categoryRouter from "./category";
import commentRouter from "./comment.route";
import userRouter from "./user";
const appRouter = Router();
appRouter.use("/categories", categoryRouter);
appRouter.use("/users", userRouter);

appRouter.use("/posts", postRoute);
appRouter.use("/channels", channelRoute);

appRouter.use("/comments", commentRouter);
export default appRouter;
