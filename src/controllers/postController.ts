import { Request, Response, NextFunction } from "express";
import {
  makePost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../helpers/postHelpers";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { ErrorResponse } from "../utils/types";
import { PostRequestDto } from "../validators/postSchema";

export const savePost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body satisfies PostRequestDto;
    const post = await makePost(data);
    res.status(HttpStatus.CREATED).json({ post });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const getAllPosts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const posts = await getPosts();
    res.status(HttpStatus.OK).json({ posts });
  } catch (error) {
    next(error);
  }
};

export const getPost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const post = await getPostById(id);
    res.status(HttpStatus.OK).json({ post });
  } catch (error) {
    next(error);
  }
};

export const updatePostById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const post = await updatePost(id, data);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "Post updated successfully", post });
  } catch (error) {
    next(error);
  }
};

export const deletePostById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const post = await deletePost(id);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "Post deleted successfully", post });
  } catch (error) {
    next(error);
  }
};
