import { Request, Response } from "express";
import prisma from "../utils/prisma";
import * as userHelper from "../helpers/userhelper";
import * as bcrypt from "../utils/bcrypt";
import jwt from "jsonwebtoken";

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
    const newUser = await userHelper.createUser({ ...userData });
    res.status(201).json(newUser);
  } catch (error) {
    console.error("Error in signUp:", error);
    res.status(500).json({ error: "Error creating user" });
  }
};

export const logIn = async (req: Request, res: Response) => {
  const userData: { email: string; password: string } = req.body;
  try {
    const user = await userHelper.getUserByEmail(userData.email);

    if (!user) return res.status(404).json({ message: "user not found" });

    const isMatch = await bcrypt.compare(userData.password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "invalid credential" });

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
    res.status(200).json({ token });
  } catch (error) {
    console.error("Error in signIn:", error);
    res.status(500).json({ error: "Error signing in" });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userHelper.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Error fetching users" });
  }
};

export const patchUser = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const userData = req.body;
  try {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password);
    }
    const updatedUser = await userHelper.updateUser(userId, userData);
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Error updating user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const userId = req.params.id;
  try {
    await userHelper.deleteUser(userId);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ error: "Error deleting user" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const userId = req.params.id;
  try {
    const user = await userHelper.getUserById(userId);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ error: "Error fetching user" });
  }
};
