import { Request, Response, NextFunction } from "express";
import {
  makePost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../helpers/postHelpers";

export const savePost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body;
    const post = await makePost(data);
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

export const getAllPosts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const post = await getPosts();
    res.status(200).json(post);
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
    res.status(200).json(post);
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
    res.status(200).json({ message: "Post updated successfully", post: post });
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
    res.status(200).json({ message: "Post deleted successfully", post: post });
  } catch (error) {
    next(error);
  }
};
