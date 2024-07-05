import {Request, Response, NextFunction} from "express"
import {HttpStatus} from "../utils/http-status"
import customError from "../utils/CustomError"
import { 
    saveComment,
    loadAllComment,
    loadSingleComment,
    editComment,
    removeComment
 } from "../helpers/comment";



export const createComment = async(req:Request, res: Response, next: NextFunction) =>{
    try{
        const data: any = req.body;
        const comment = await saveComment(data)
        res.status(HttpStatus.CREATED).json({comment})

    }catch(error: any){
        console.log(error)
        next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};


export const getComment = async(req:Request, res: Response, next: NextFunction)=>{
    try{
        const comment = await loadAllComment()
        res.status(HttpStatus.OK).json({comment})
    }catch(error: any){
        console.log(error)
        next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

export const getSingleComment = async(req: Request, res: Response, next: NextFunction)=>{
  try{
    const { id }=  req.params;
    const comment = await loadSingleComment(id)
    res.status(HttpStatus.OK).json({comment})
  } catch(error: any){
    console.log(error)
    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
  } 
};


export const updateComment = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const { id } = req.params;
        console.log(id)
        const data = req.body
        const comment = await editComment(id , data)
        res.status(HttpStatus.OK).json({message:"comment Updated", comment})
    }catch(error: any){
        console.log(error)
        next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

export const deleteComment = async(req:Request, res: Response, next: NextFunction)=>{
    try{
        const { id } = req.params;
        const comment = await removeComment(id)
    res.status(HttpStatus.OK).json({message: "comment deleted", comment})
    }catch(error: any){
        console.log(error)
        next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

