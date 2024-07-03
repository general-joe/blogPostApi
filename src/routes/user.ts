import { Router } from "express";
const userRouter = Router();

import * as user from "../controllers/user";

userRouter.post("/signup", user.signUp);
userRouter.post("/login", user.logIn);
userRouter.get("/", user.getUsers);
userRouter.get("/:id", user.getUserById);
userRouter.patch("/:id", user.patchUser);
userRouter.delete("/:id", user.deleteUser);

export default userRouter;
