import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { RequestDto, ReactionSchema } from "../validators/reactionSchema";

export const saveReactions = async (data: RequestDto) => {
  const validate = ReactionSchema.safeParse(data);

  if (validate.success) {
    const postId: any = data.postId;
    // Check if post exist...
    const postExist = await prisma.post.findUnique({
      where: { id: postId },
      include: { reactions: true },
    });

    if (!postExist) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Post cannot be found.");
    }
    let reactionExist = postExist.reactions.map((reaction) => {
      //return reaction where userId is equal to data.userId
      return reaction.userId;
    });
    console.log("what is this", reactionExist);

    if (reactionExist.length > 0 && reactionExist.includes(data.userId)) {
      console.log("what is this", reactionExist);
      const removedUser = await prisma.reaction.deleteMany({
        where: { userId: data.userId },
      });

      throw new HttpException(HttpStatus.NOT_FOUND, "User has liked already!");
    }

    return await prisma.reaction.create({
      data: { ...data, userId: data.userId!, commentId: data.commentId! },
    });
  } else if ("error" in validate) {
    const errors = validate.error.issues.map(
      ({ message, path }) => `${path}: ${message}`
    );
    throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
  }
};

export const makeReactions = async (data: RequestDto) => {
  const validate = ReactionSchema.safeParse(data);
  if (validate.success) {
    const commentId: any = data.commentId;
    // Check if Comment exist...
    const commentExist = await prisma.comment.findUnique({
      where: { id: commentId },
    });
    if (!commentExist) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Comment cannot be found.");
    }
    return await prisma.reaction.create({
      data: { ...data, userId: data.userId!, commentId: data.commentId ?? "" },
    });
  } else if ("error" in validate) {
    const errors = validate.error.issues.map(
      ({ message, path }) => `${path}: ${message}`
    );
    throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
  }
};

export const loadAllReactions = async () => {
  return await prisma.reaction.findMany({
    orderBy: [{ createdAt: "desc" }],
  });
};

export const loadSingleReactions = async (id: string) => {
  return await prisma.reaction.findUnique({
    where: { id },
  });
};

export const editReactions = async (id: string, data: any) => {
  return await prisma.reaction.update({
    where: { id },
    data,
  });
};

export const removeReactions = async (id: string) => {
  return await prisma.reaction.delete({
    where: { id },
  });
};
