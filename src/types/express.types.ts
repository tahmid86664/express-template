import { Request, Response, NextFunction } from "express";

export interface CustomRequest extends Request {
  user?: Record<string, unknown>;
}

export type AsyncRequestHandler = (
  req: CustomRequest,
  res: Response,
  next: NextFunction,
) => Promise<unknown>;
