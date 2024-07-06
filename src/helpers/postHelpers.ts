import prisma from "../utils/prismaUtils";
import { post_schema } from "../validators/postSchema";

 
export const makePost = async (data: any) => {
  const validate = post_schema.parse(data);

  // The data contains userId, categoryId, and channelId
  const { userId, categoryId, channelId } = validate;

  // Check if the user exists
  const userExists = await prisma.user.findUnique({ where: { id: userId } });
  if (!userExists) {
    throw new Error("User does not exist");
  }

  // Check if the category exists
  const categoryExists = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  if (!categoryExists) {
    throw new Error("Category does not exist");
  }

  // Check if the channel exists
  const channelExists = await prisma.channel.findUnique({
    where: { id: channelId },
  });
  if (!channelExists) {
    throw new Error("Channel does not exist");
  }

  // All checks passed, proceed to create the post
  const post = await prisma.post.create({
    data: validate,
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
      id,
    },
  });
  return post;
};
