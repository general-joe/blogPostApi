import prisma from "../utils/prisma";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { commentRequestDto, commentSchema } from "../validators/commentSchema";

export const saveComment = async (data: commentRequestDto) => {
  const validate = commentSchema.safeParse(data);

  if (validate.success) {
    const { description } = data;
    const descriptionExist = await prisma.comment.findFirst({
      where: { description },
    });

    if (!descriptionExist) {
      throw new HttpException(
        HttpStatus.BAD_REQUEST,
        "No description for this comment"
      );
    }

    return await prisma.comment.create({
      data,
    });
  } else {
    const errors = validate.error.issues.map(
      ({ message, path }) => `${path}: ${message}`
    );

    throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
  }
};

export const loadAllComment = async (id: string) => {
  //find all comment related to a post using the post id
  const comment = await prisma.comment.findMany({
    orderBy: [{ createdAt: "desc" }],
    where: {
      postId: id,
    },
    include: {
      reactions: true,
<<<<<<< HEAD
      user: true,
=======
>>>>>>> 7014d327d7bb768186ad13070e62128db3641fa4
    },
  });
  return comment;
};

export const loadSingleComment = async (id: string) => {
  //find all comment related to a post using the post id
  const comment = await prisma.comment.findMany({
    where: {
      postId: id,
    },
    include: {
      reactions: true,
    },
  });
  return comment;
};

export const editComment = async (id: string, data: any) => {
  const comment = await prisma.comment.update({
    where: {
      id,
    },
    data,
  });
  return comment;
};

export const removeComment = async (id: string) => {
  const comment = await prisma.comment.delete({
    where: {
      id,
    },
  });
  return comment;
};
