import { Request, Response, NextFunction } from "express";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import {
  saveComment,
  loadAllComment,
  loadSingleComment,
  editComment,
  removeComment,
  loadCommentByPostId,
} from "../helpers/comment";
import { commentRequestDto } from "../validators/commentSchema";
import { UserPayload } from "../utils/jsonwebtoken";
declare global {
  namespace Express {
      interface Request {
          post?: any; 
      }
  }
}

export const createComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body satisfies commentRequestDto;

    const comment = await saveComment(data);
    res.status(HttpStatus.OK).json({ comment });
  } catch (error: any) {
    next(new HttpException(500, error.toString()));
  }
};

export const getComment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const comment = await loadAllComment();
    res.status(HttpStatus.OK).json({ comment });
  } catch (error: any) {
    next(new HttpException(500, error.toString()));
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
  } catch (error: any) {
    next(new HttpException(500, error.toString()));
  }
};

export const getCommentByPostId = async(
  req: Request,
  res: Response,
  next: NextFunction
)=>{
  try{
    const { postId } = req.params;
    const comment = await loadCommentByPostId(postId);
    res.status(HttpStatus.OK).json({
      comment,
      userId: req.post.userId
    });

  }catch(error: any){
    next(new HttpException(500, error.toString()));
  }
}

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
  } catch (error: any) {
    next(new HttpException(500, error.toString()));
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
  } catch (error: any) {
    next(new HttpException(500, error.toString()));
  }
};
