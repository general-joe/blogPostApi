import { Router } from "express";
const router = Router();
const commentRouter = router;
import * as comment from "../controllers/commentController";

commentRouter.post("/create", comment.createComment);
commentRouter.get("/post/:postId", comment.getCommentByPostId);
commentRouter.put("/:id", comment.updateComment);
commentRouter.get("/:id", comment.getSingleComment);
commentRouter.get("/", comment.getComment);
commentRouter.delete("/:id", comment.deleteComment);

export default router;
