import { Router } from "express";
import {
  signUp,
  logIn,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user";
const userRouter = Router();

userRouter.post("/signup", signUp);
userRouter.post("/login", logIn);
userRouter.get("/", getUsers);
userRouter.get("/:id", getUserById);
userRouter.patch("/:id", updateUser);
userRouter.delete("/:id", deleteUser);

export default userRouter;
