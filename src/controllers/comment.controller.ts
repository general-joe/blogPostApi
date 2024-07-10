import { Request, Response, NextFunction } from "express";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
import {
  saveComment,
  loadAllComment,
  loadSingleComment,
  editComment,
  removeComment,
} from "../helpers/comment";
import { commentRequestDto } from "../validators/commentSchema";
import HttpException from "../utils/http-error";

export const createComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body satisfies commentRequestDto;

    const comment = await saveComment(data);
    res.status(HttpStatus.OK).json({ comment });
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

export const getComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const id = req.body;
  try {
    const comment = await loadAllComment(id);
    res.status(HttpStatus.OK).json({ comment });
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

export const getSingleComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const comment = await loadSingleComment(id);
    res.status(HttpStatus.OK).json({ comment });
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

export const updateComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const comment = await editComment(id, data);
    res.status(HttpStatus.OK).json({ message: "comment Updated", comment });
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

export const deleteComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const comment = await removeComment(id);
    res.status(HttpStatus.OK).json({ message: "comment deleted", comment });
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
