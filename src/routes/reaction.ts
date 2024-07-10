import { Router } from "express";
const reactionRoute = Router();

// import controllers...
import {
        getAllReactions,
        getSingleReactions,
        createReactions,
        createReactionsforComments,
        updateReactions,
        deleteReaction,
} from '../controllers/reaction.controllers';


// Routing CRUD for reaction.controllers...
reactionRoute.get( '/', getAllReactions );
reactionRoute.get( '/:id', getSingleReactions );
reactionRoute.post( '/', createReactions );
reactionRoute.post('/comment'), createReactionsforComments;
reactionRoute.put( '/:id', updateReactions );
reactionRoute.delete( '/:id', deleteReaction );

export default reactionRoute;
