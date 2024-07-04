import express, { Express, NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import router from "./routes/index";
import morgan from "morgan"

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(morgan("dev"))

app.use("/api/reaction", router);
app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
});
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.log("error handler: ", error.status, next);
  res.status(error.status).json({
    status: error.status,
    error: error.message,
  });
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
