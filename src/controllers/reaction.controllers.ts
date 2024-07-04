import {Request, Response, NextFunction } from "express";
import { httpstatus } from "../utils/httpstatusCode";
import customError from "../utils/CustomError";
import {
    getAllReactions,
    createReaction,
    deleteReaction,

} from "../helpers/reaction.helpers";

export const loadReactions = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const reaction = await getAllReactions()
        res.status(httpstatus.OK).json({reaction})
    }catch(error: any){
        console.error(error)
        next(new customError(500, error.toString()))
    }
};

export const addReaction = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const data = req.body
        const reaction = await createReaction(data)
        res.status(httpstatus.CREATED).json({reaction})
    }catch(error: any){
        console.log(error)
        next(new customError(500, error.toString()))
    }
};

