import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { HttpStatus } from "./http-status";

interface UserPayload {
  id: string;
  email: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

const authenticateJWT = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.header("Authorization");
  const token = authHeader?.split(" ")[1];

  if (token) {
    jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
      if (err) {
        return res
          .status(HttpStatus.FORBIDDEN)
          .json({ message: "Invalid token" });
      }
      req.user = user as UserPayload;
      next();
    });
  } else {
    res.status(HttpStatus.FORBIDDEN);
  }
};

export default authenticateJWT;
