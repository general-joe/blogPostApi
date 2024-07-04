import prisma from "../utils/prismaUtils";
import { post_schema } from "../validators/postSchema";

export const makePost = async (data: any) => {
  const validate = post_schema.parse(data);
  const post = await prisma.post.create({
    data: {
      title: validate.title,
      description: validate.description,
      publish: validate.publish,
      userId: validate.userId,
      categoryId: validate.categoryId,
      channelId: validate.categoryId,
      reason: validate.reason,
    },
  });
  return post;
};

export const getPosts = async () => {
  const posts = await prisma.post.findMany();
  return posts;
};

export const getPostById = async (id: string) => {
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },
  });
  return post;
};

export const updatePost = async (id: string, data: any) => {
  const validate = post_schema.parse(data);
  const post = await prisma.post.update({
    where: {
      id: id,
    },
    data: {
      title: validate.title,
      description: validate.description,
      publish: validate.publish,
      userId: validate.userId,
      categoryId: validate.categoryId,
      channelId: validate.categoryId,
      reason: validate.reason,
    },
  });
  return post;
};

export const deletePost = async (id: string) => {
  const post = await prisma.post.delete({
    where: {
      id: id,
    },
  });
  return post;
};
