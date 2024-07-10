import { Request, Response, NextFunction } from "express";
import { HttpStatus } from "../utils/http-status";
import customError from "../utils/http-error";
import {
  saveReactions,
  makeReactions,
  loadAllReactions,
  loadSingleReactions,
  editReactions,
  removeReactions,
} from "../helpers/reaction.helpers";
import { RequestDto } from "../validators/reactionSchema";

export const createReactions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data: RequestDto = req.body;
    const reaction = await saveReactions(data);
    res.status(HttpStatus.CREATED).json({ reaction });
  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};
export const createReactionsforComments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data: RequestDto = req.body;
    const reaction = await makeReactions(data);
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
    res
      .status(HttpStatus.OK)
      .json({ message: "reaction Updated...", Reactions });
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
    res.status(HttpStatus.OK).json({ message: "reaction deleted", Reaction });
  } catch (error: any) {
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
  }
};
