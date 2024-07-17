import prisma from "../utils/prisma";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { commentRequestDto, commentSchema } from "../validators/commentSchema";

export const saveComment = async (data: any) => {
  if (data.postId) {
    const exists = await prisma.post.findUnique({
      where: {
        id: data.postId,
      },
    });
    if (!exists) {
      throw new HttpException(HttpStatus.BAD_REQUEST, "Post ID not Exits");
    }
  }
  if (data.commentId) {
    const exists = await prisma.comment.findUnique({
      where: {
        id: data.commentId,
      },
    });
    if (!exists) {
      throw new HttpException(HttpStatus.BAD_REQUEST, "Comment ID not Exits");
    }
  }

  const comment = await prisma.comment.create({
    data,
  });
  return comment;
};

export const loadAllComment = async (id: string) => {
  //find all comment related to a post using the post id
  const comment = await prisma.comment.findMany({
    orderBy: [{ createdAt: "desc" }],
    where: {
      postId: id,
    },
    include: {
      user: true,
      reactions: true,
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
      user: true,
    },
  });
  console.log("Hello comment routes");
  return comment;
};

export const loadCommentByPostId = async (postId: string) => {
  console.log(postId);

  const comment = await prisma.comment.findMany({
    where: {
      postId,
    },
    include: {
      user: true,
      comments: {
        include: {
          user: true,
          reactions: true,
        },
      },
    },
  });
  return comment;
};

export const editComment = async (id: string, data: commentRequestDto) => {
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
