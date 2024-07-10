import { Router } from "express";
const router = Router();
const commentRouter = router;
import * as comment from "../controllers/comment.controller";

commentRouter.post("/create", comment.createComment);
commentRouter.put("/:id", comment.updateComment);
commentRouter.get("/:id", comment.getSingleComment);
commentRouter.get("/", comment.getComment);
commentRouter.get("/:post", comment.getCommentByPostId);
commentRouter.delete("/:id", comment.deleteComment);

export default router;
