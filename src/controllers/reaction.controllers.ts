import { Request, Response, NextFunction } from "express";
import { HttpStatus } from "../utils/http-status";
import customError from "../utils/http-error";
import {
  saveReactions,
  loadAllReactions,
  loadSingleReactions,
  editReactions,
  removeReactions,
  lodReactionsByPost
} from "../helpers/reaction.helpers";
import { ReactionData } from "../helpers/reaction.helpers";

export const createReactions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data: ReactionData = req.body;
    const reaction = await saveReactions(data);
    res.status(HttpStatus.CREATED).json({ reaction });
  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};

export const getAllReactions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const reaction = await loadAllReactions();
    res.status(HttpStatus.OK).json({ reaction });
  } catch (error: any) {
    console.error(error);
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};

export const getSingleReactions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  try {
    const reaction = await loadSingleReactions(id);
    res.status(HttpStatus.OK).json({ reaction });
  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};

export const updateReactions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const Reactions = await editReactions(id, data);
    res.status(HttpStatus.OK).json({ message: "reaction Updated...", Reactions});

  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};

export const deleteReaction = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const Reaction = await removeReactions(id);
    res.status(HttpStatus.OK).json({ message: "reaction deleted",Reaction });

  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};

export const getReactionsByPost = async (req: Request, res: Response, next: NextFunction) => {
  const postId = req.params.postId;
  try {
    const reactions = await lodReactionsByPost(postId);
    res.status(HttpStatus.OK).json({message: "reaction fetch by post...", reactions});
  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};