import {Request, Response, NextFunction } from "express";
import { HttpStatus } from "../utils/http-status";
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
        res.status(HttpStatus.CREATED).json({reaction})
    } catch (error: any) {
                        console.log(error)
                        next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

export const getAllReactionsHandler  = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const reaction = await getAllReactions();
        res.status(HttpStatus.OK).json({reaction});
    }catch(error: any){
                    console.error(error);
                    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()));
    }
};

export const getReactionByIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    try {
        const reaction = await getReactionById( id );
        res.status(HttpStatus.OK).json({reaction});
    } catch (error: any) {
                    res.status(HttpStatus.INTERNAL_SERVER_ERROR);
                    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    };
}

export const updateReactionHandler = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
        const { id } = req.params;
        const data  = req.body;
        
        const updatedReaction = await updateReaction( id, data  );
        if (!updatedReaction) {
            return res.status(HttpStatus.NOT_FOUND).send('Reaction not found');
        }

        res.status(HttpStatus.OK).json({updatedReaction});
        
    } catch (error: any) {
        res.status(HttpStatus.INTERNAL_SERVER_ERROR);
        
        next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
};

export const deleteReactionHandler = async (req: Request, res: Response, next: NextFunction ) => {
    const { id } = req.params;
    try {
      const deletedReaction = await deleteReaction(id);
      if (!deletedReaction) {
        return res.status(HttpStatus.NOT_FOUND).send('Reaction not found');
      }
      res.status(HttpStatus.OK).json({deletedReaction});
    } catch (error: any) {
                    res.status(HttpStatus.INTERNAL_SERVER_ERROR);
                    next(new customError(HttpStatus.INTERNAL_SERVER_ERROR, error.toString()))
    }
    
  };
