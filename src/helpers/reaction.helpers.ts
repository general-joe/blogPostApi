import prisma from "../utils/prisma";

interface Reaction {
    id: string;
    type: 'LIKES' | 'DISLIKES';
    userId?: string;
    postId?: string;
    commentId?: string;
    createdAt: Date;
    updatedAt: Date;
  }

  interface createReactionInterface {
    id: string;
    type: 'LIKES' | 'DISLIKES';
    userId?: string;
    postId?: string;
    commentId?: string;
  }
  interface UpdateReactionData extends Omit<Reaction, 'type'> {
    type?: 'LIKES' | 'DISLIKES';
  }
export const createReaction = async (data: createReactionInterface) => {
    return await prisma.reaction.create({
        data,
    });
};

export const updateReaction = async (id: string, data: UpdateReactionData) => {
    return await prisma.reaction.update({
        where: { id },
        data
    });
};

export const getAllReactions = async () => {
    return await prisma.reaction.findMany();
};

export const getReactionById = async (id:string) => {
    return await prisma.reaction.findUnique({
        where: { id }
    });
};



export const deleteReaction = async (id:string) => {
    return await prisma.reaction.delete({
        where: { id }
    });
};