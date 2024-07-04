import {Router} from "express";

import {
        getAllReactionsHandler,
        getReactionByIdHandler,
        createReactionHandler,
        updateReactionHandler,
        deleteReactionHandler,
} from '../controllers/reaction.controllers';

const reactionRoute = Router();
reactionRoute.get( '/', getAllReactionsHandler );
reactionRoute.get( '/:id', getReactionByIdHandler );
reactionRoute.post( '/', createReactionHandler );
reactionRoute.put( '/:id', updateReactionHandler );
reactionRoute.delete( '/:id', deleteReactionHandler );

export default reactionRoute;
