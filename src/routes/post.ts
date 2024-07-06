import { Router } from "express";
const postRoute = Router();
import * as post from "../controllers/postController";
import { validatePayload } from "../middlewares/validate-payload";
import upload from "../utils/multer";
postRoute.post(
  "/create",
  upload.single("attachment"),
  validatePayload("post"),
  post.savePost
);
postRoute.get("/", post.getAllPosts);
postRoute.put("/update", post.updatePostById);
postRoute.post("/publish");
postRoute.post("/unpublish");
postRoute.get("/:id", post.getPost);
postRoute.delete("/:id", post.deletePostById);

export default postRoute;
