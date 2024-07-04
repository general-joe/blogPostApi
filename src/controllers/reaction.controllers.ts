import {Request, Response, NextFunction } from "express";
import { httpstatus } from "../utils/httpstatusCode";
import customError from "../utils/CustomError";
import {
    createReaction,
    deleteReaction,
    getAllReactions,
    getReactionById,
    updateReaction,

} from "../helpers/reaction.helpers";

export const createReactionHandler  = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const data = req.body
        const reaction = await createReaction(data)
        res.status(httpstatus.CREATED).json({reaction})
    } catch (error: any) {
                        console.log(error)
                        next(new customError(httpstatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

export const getAllReactionsHandler  = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const reaction = await getAllReactions();
        res.status(httpstatus.OK).json({reaction});
    }catch(error: any){
                    console.error(error);
                    next(new customError(httpstatus.INTERNAL_SERVER_ERROR, error.toString()));
    }
};

export const getReactionByIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    try {
        const reaction = await getReactionById( id );
        res.status(httpstatus.OK).json({reaction});
    } catch (error: any) {
                    res.status(httpstatus.INTERNAL_SERVER_ERROR);
                    next(new customError(httpstatus.INTERNAL_SERVER_ERROR, error.toString()))
    };
}

export const updateReactionHandler = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
        const { id } = req.params;
        const data  = req.body;
        
        const updatedReaction = await updateReaction( id, data  );
        if (!updatedReaction) {
            return res.status(httpstatus.NOT_FOUND).send('Reaction not found');
        }

        res.status(httpstatus.OK).json({updatedReaction});
        
    } catch (error: any) {
        res.status(httpstatus.INTERNAL_SERVER_ERROR);
        
        next(new customError(httpstatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

export const deleteReactionHandler = async (req: Request, res: Response, next: NextFunction ) => {
    const { id } = req.params;
    try {
      const deletedReaction = await deleteReaction(id);
      if (!deletedReaction) {
        return res.status(httpstatus.NOT_FOUND).send('Reaction not found');
      }
      res.status(httpstatus.OK).json({deletedReaction});
    } catch (error: any) {
                    res.status(httpstatus.INTERNAL_SERVER_ERROR);
                    next(new customError(httpstatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
    
  };
