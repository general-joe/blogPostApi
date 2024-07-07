import prisma from "../utils/prisma";
import { RequestDto } from "../validators/reactionSchema";


export const saveReactions = async (data: RequestDto ) => {
    return await prisma.reaction.create({
        data
    });
};

export const loadAllReactions = async () => {
    return await prisma.reaction.findMany({
      orderBy: [{ createdAt: "desc"}]
    });
};

export const loadSingleReactions = async (id:string) => {
    return await prisma.reaction.findUnique({
        where: { id, }
    });
};

export const editReactions = async (id: string, data: any) => {
    return await prisma.reaction.update({
      where: { id, },
      data,
    });
};

export const removeReactions = async (id:string) => {
    return await prisma.reaction.delete({
        where: { id, },
    });
};

export const lodReactionsByPost = async (postId: string) => {
    return await prisma.reaction.findMany({
      where: { postId },
      include: { user: true, comment: true },
    });
  };