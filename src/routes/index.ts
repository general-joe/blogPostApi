import express from "express";

import {
        getAllReactionsHandler,
        getReactionByIdHandler,
        createReactionHandler,
        updateReactionHandler,
        deleteReactionHandler,
} from '../controllers/reaction.controllers';

const router = express.Router();

router.get( '/', getAllReactionsHandler );
router.get( '/:id', getReactionByIdHandler );
router.post( '/', createReactionHandler );
router.put( '/:id', updateReactionHandler );
router.delete( '/:id', deleteReactionHandler );

export default router;

