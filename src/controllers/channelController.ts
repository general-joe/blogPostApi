import { Request, Response, NextFunction } from "express";
import {
  makeChannel,
  getChannels,
  getChannelById,
  updateChannel,
  deleteChannel,
} from "../helpers/channelHelpers";

export const saveChannel = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body;
    //check if the channel exists using the name
    const channel = await makeChannel(data);
    res.status(201).json({ channel });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getAllChannels = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const channel = await getChannels();
    res.status(200).json(channel);
  } catch (error) {
    next(error);
  }
};

export const getChannel = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const channel = await getChannelById(id);
    res.status(200).json(channel);
  } catch (error) {
    next(error);
  }
};

export const updateChannelById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const channel = await updateChannel(id, data);
    res
      .status(200)
      .json({ message: "Channel updated successfully", channel: channel });
  } catch (error) {
    next(error);
  }
};

export const deleteChannelById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const channel = await deleteChannel(id);
    res
      .status(200)
      .json({ message: "Channel deleted successfully", channel: channel });
  } catch (error) {
    next(error);
  }
};
