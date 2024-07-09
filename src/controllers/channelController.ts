import { Request, Response, NextFunction } from "express";
import {
  makeChannel,
  getChannels,
  getChannelById,
  updateChannel,
  deleteChannel,
} from "../helpers/channelHelpers";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { ErrorResponse } from "../utils/types";
import { channelRequestDto } from "../validators/channelSchema";

export const saveChannel = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body satisfies channelRequestDto;
    //check if the channel exists using the name
    const channel = await makeChannel(data);
    res.status(HttpStatus.CREATED).json({ channel });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const getAllChannels = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const channel = await getChannels();
    res.status(HttpStatus.OK).json(channel);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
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
    res.status(HttpStatus.OK).json(channel);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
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
      .status(HttpStatus.OK)
      .json({ message: "Channel updated successfully", channel: channel });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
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
      .status(HttpStatus.OK)
      .json({ message: "Channel deleted successfully", channel: channel });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};
