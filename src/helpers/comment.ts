import prisma from "../utils/prisma";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { commentRequestDto, commentSchema } from "../validators/commentSchema";

export const saveComment = async (data: any) => {
  await prisma.post.findUnique({
    where: {
      id: data.postId,
    }
    
  })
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
      reactions: true,
    },
  });
  return comment;
};

export const loadCommentByPostId = async(postId: string)=>{
  const comment = await prisma.post.findUnique({
    where: {
      id: postId,
    }
  })
  return comment;
}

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
