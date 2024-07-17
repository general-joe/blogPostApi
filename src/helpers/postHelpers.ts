import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { PostRequestDto, PostSchema } from "../validators/postSchema";

export const makePost = async (data: PostRequestDto) => {
  const validate = PostSchema.safeParse(data);
  if (validate.success) {
    // The data contains userId, categoryId, and channelId
    const { userId, categoryId, channelId } = data;
    // Check if the user exists
    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      throw new HttpException(
        HttpStatus.NOT_FOUND,
        "User for this Post not found. "
      );
    }

    // Check if the category exists
    const categoryExists = await prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!categoryExists) {
      throw new HttpException(
        HttpStatus.NOT_FOUND,
        "Category for this Post not found. "
      );
    }

    // Check if the channel exists
    if (channelId) {
      const channelExists = await prisma.channel.findUnique({
        where: { id: channelId },
      });
      if (!channelExists) {
        throw new HttpException(
          HttpStatus.NOT_FOUND,
          "Channel for this Post not found. "
        );
      }
    }
    // All checks passed, proceed to create the post
    return await prisma.post.create({
      data,
    });
  } else if ("error" in validate) {
    const errors = validate.error.issues.map(
      ({ message, path }) => `${path}: ${message}`
    );

    throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
  }
};
//This to include comments in the post
export const getPosts = async () => {
  //get all posts and pupute the comments, reactions and channel
  const posts = await prisma.post.findMany({
    include: {
      comments: true,
      reactions: true,
      channel: true,
      category: true,
    },
  });

  return posts;
};
export const getPostById = async (id: string) => {
  //get a post by id and populate the comments and reactions
  const post = await prisma.post.findUnique({
    where: {
      id,
    },
    include: {
      user: true,
      category: true,
      channel: true,
      comments: true,
      reactions: true,
    },
  });
  return post;
};

export const updatePost = async (id: string, data: PostRequestDto) => {
  const validate = PostSchema.parse(data);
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
