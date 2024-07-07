import { Router } from "express";
const reactionRoute = Router();

// import controllers...
import {
        getAllReactions,
        getSingleReactions,
        getReactionsByPost,
        createReactions,
        updateReactions,
        deleteReaction,
} from '../controllers/reaction.controllers';


// Routing CRUD for reaction.controllers...
reactionRoute.get( '/', getAllReactions );
reactionRoute.get( '/:id', getSingleReactions );
reactionRoute.get('/reaction/postid/:id', getReactionsByPost);
reactionRoute.post( '/', createReactions );
reactionRoute.put( '/:id', updateReactions );
reactionRoute.delete( '/:id', deleteReaction );

export default reactionRoute;
