import { NextFunction, Request, Response } from "express";

import * as userHelper from "../helpers/userhelper";
import * as bcrypt from "../utils/bcrypt";
import jwt from "jsonwebtoken";
import { HttpStatus } from "../utils/http-status";
import { UserRequestDto } from "../validators/userSchema";
import HttpException from "../utils/http-error";
import { ErrorResponse } from "../utils/types";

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

export const signUp = async (req: Request, res: Response ,next:NextFunction) => {
  try {
    
    const userData: UserData = req.body satisfies UserRequestDto
    //make sure u check whether the user already exists, if not create
   

    const newUser = await userHelper.createUser({ ...userData });
    const { password, ...user } = newUser;
    res.status(HttpStatus.CREATED).json({
      newUser,
    });
  } catch (error) {
    const err= error as ErrorResponse;
    next(
      new HttpException(
        err.status|| HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    )
  }
};

export const logIn = async (req: Request, res: Response,next:NextFunction) => {
  const userData: { email: string; password: string } = req.body;
  if (!userData.email || !userData.password){
    throw new HttpException(
      HttpStatus.BAD_REQUEST,"Please provide all fields"
    )
  }
  try {
    const user = await userHelper.getUserByEmail(userData.email);

    if (!user)
       throw new HttpException(
        HttpStatus.NOT_FOUND,"User Does not Exist"
      )

    const isMatch = await bcrypt.compare(userData.password, user.password);
    if (!isMatch)
      throw new HttpException(
        HttpStatus.UNAUTHORIZED,"Invalid User Credentials"
      )
   
      const token = jwt.sign({
          id: user.id,
          email: user.email,
          role: user.status,
        },
        process.env.JWT_SECRET as string,
        {
          expiresIn: "1h",
        }
      );
      res.status(HttpStatus.OK).json({ token});
   
  } catch (error) {
    const err= error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    )
  }
};

export const getUsers = async (req: Request, res: Response, next:NextFunction) => {
  try {
    const users = await userHelper.getAllUsers();
    res.status(HttpStatus.OK).json({ users });
  } catch (error) {
   const err=error as ErrorResponse;
   next(
    new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message 
    )
   )
  }
};

export const updateUser = async (req: Request, res: Response, next:NextFunction) => {
  const userId = req.params.id;
  const userData = req.body;
  try {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password);
    }
    const updatedUser = await userHelper.updateUser(userId, userData);
    res.status(HttpStatus.CREATED).json(updatedUser);
  } catch (error) {
    const err=error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    )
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

export const getUserById = async (req: Request, res: Response,next:NextFunction) => {
  const userId = req.params.id;
  try {
    const user = await userHelper.getUserById(userId);
    if (user) {
      res.status(HttpStatus.OK).json(user);
    } else {
      res.status(HttpStatus.NOT_FOUND).json({ message: "User not found" });
    }
  } catch (error) {
    const err=error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    )
  }
};
