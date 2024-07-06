import { Request, Response } from "express";

import * as userHelper from "../helpers/userhelper";
import * as bcrypt from "../utils/bcrypt";
import jwt from "jsonwebtoken";
import { HttpStatus } from "../utils/http-status";
import { httpstatus } from "../utils/httpstatus";

interface UserData {
  id?: string;
  first_name: string;
  last_name: string;
  nickname?: string;
  email: string;
  password: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
  status: Status;
}

enum Status {
  ACTIVE = "ACTIVE",
  BLOCKED = "BLOCKED",
  INACTIVE = "INACTIVE",
  REMOVED = "REMOVED",
}

export const signUp = async (req: Request, res: Response) => {
  try {
    const userData: UserData = req.body;
    //make sure u check whether the user already exists, if not create
    const findUser = await userHelper.getUserByEmail(userData.email);
    if (findUser)
      return res
        .status(httpstatus.BAD_REQUEST)
        .json({ message: "User already exists" });

    const newUser = await userHelper.createUser({ ...userData });
    const { password, ...user } = newUser;
    res.status(HttpStatus.CREATED).json({
      user:userData
    });
  } catch (error) {
    throw new Error("Error creating user");
  }
};

export const logIn = async (req: Request, res: Response) => {
  const userData: { email: string; password: string } = req.body;
  try {
    const user = await userHelper.getUserByEmail(userData.email);

    if (!user)
      return res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: "user not found" });

    const isMatch = await bcrypt.compare(userData.password, user.password);
    if (!isMatch)
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .json({ message: "invalid credential" });
    else {
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.status,
        },
        process.env.JWT_SECRET as string,
        {
          expiresIn: "1h",
        }
      );
      res.status(HttpStatus.OK).json({ token, id: user.id, email: user.email });
    }
  } catch (error) {
    console.error("Error in signIn:", error);
    throw new Error("Error in signIn");
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userHelper.getAllUsers();
    res.status(HttpStatus.OK).json({ users });
  } catch (error) {
    console.error("Error fetching users:", error);
    throw new Error("Error fetching user");
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const userData = req.body;
  try {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password);
    }
    const updatedUser = await userHelper.updateUser(userId, userData);
    res.status(HttpStatus.CREATED).json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    throw new Error("Error updating user");
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const userId = req.params.id;
  try {
    await userHelper.deleteUser(userId);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    throw new Error("Error deleting user");
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const userId = req.params.id;
  try {
    const user = await userHelper.getUserById(userId);
    if (user) {
      res.status(HttpStatus.OK).json(user);
    } else {
      res.status(HttpStatus.NOT_FOUND).json({ message: "User not found" });
    }
  } catch (error) {
    console.error("Error fetching user:", error);
    throw new Error("Error fetching user");
  }
};
