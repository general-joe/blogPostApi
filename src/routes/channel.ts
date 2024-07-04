import { Router } from "express";
const channelRoute = Router();
import * as channel from "../controllers/channelController";

channelRoute.post("/create", channel.saveChannel);
channelRoute.put("/update", channel.updateChannelById);
channelRoute.delete("/:id", channel.deleteChannelById);
channelRoute.get("/:id", channel.getChannel);
channelRoute.get("/channel", channel.getAllChannels);

export default channelRoute;
