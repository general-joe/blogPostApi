import prisma from "../utils/prisma";

export const saveComment = async (data: any) => {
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
      user: true,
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
