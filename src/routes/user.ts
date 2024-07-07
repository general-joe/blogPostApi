import { Router } from "express";
import {
  signUp,
  logIn,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user";
import { validatePayload } from "../middlewares/validate-payload";
const userRouter = Router();

userRouter.post("/signup",validatePayload("user"), signUp);
userRouter.post("/login",validatePayload("user"), logIn);
userRouter.get("/", getUsers);
userRouter.get("/:id", getUserById);
userRouter.patch("/:id", updateUser);
userRouter.delete("/:id", deleteUser);

export default userRouter;
