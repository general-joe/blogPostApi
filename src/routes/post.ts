import { Router } from "express";
const postRoute = Router();
import * as post from "../controllers/postController";
postRoute.post("/create", post.savePost);
postRoute.get("/", post.getAllPosts);
postRoute.put("/update", post.updatePostById);
postRoute.post("/publish");
postRoute.post("/unpublish");
postRoute.get("/:id", post.getPost);
postRoute.delete("/:id", post.deletePostById);

export default postRoute;
