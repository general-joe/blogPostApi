import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";

import prisma from "../utils/prisma";
import { channelRequestDto, channel_schema } from "../validators/channelSchema";

export const makeChannel = async (data: channelRequestDto) => {
  const validate = channel_schema.safeParse(data);
  if (validate.success) {
    //The data contains name
    const { name } = data;
    // Check if the channel already exists
    const channelExists = await prisma.channel.findFirst({
      where: { name: name },
    });
    if (channelExists) {
      throw new HttpException(HttpStatus.FOUND, "This channel already exist");
    }

    //if the channel doesn't exist, then proceed to create the channel

    const channel = await prisma.channel.create({
      data,
    });
    return channel;
  } else if ("error" in validate) {
    const errors = validate.error.issues.map(
      ({ message, path }) => `${path}: ${message}`
    );
    throw new HttpException(HttpStatus.BAD_REQUEST, errors.join("."));
  }
};

export const getChannels = async () => {
  const channels = await prisma.channel.findMany();
  return channels;
};

export const getChannelById = async (id: string) => {
  const channel = await prisma.channel.findUnique({
    where: {
      id: id,
    },
  });
  return channel;
};

export const updateChannel = async (id: string, data: channelRequestDto) => {
  const validate = channel_schema.parse(data);
  const channel = await prisma.channel.update({
    where: {
      id: id,
    },
    data: {
      name: validate.name,
      description: validate.description,
    },
  });
  return channel;
};

export const deleteChannel = async (id: string) => {
  const channel = await prisma.channel.delete({
    where: {
      id: id,
    },
  });
  return channel;
};
