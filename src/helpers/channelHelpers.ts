import prisma from "../utils/prismaUtils";
import { channel_schema } from "../validators/channelSchema";

export const makeChannel = async (data: any) => {
  const validate = channel_schema.parse(data);

  const channel = await prisma.channel.create({
    data: {
      name: validate.name,
      description: validate.description,
    },
  });
  return channel;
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

export const updateChannel = async (id: string, data: any) => {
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
