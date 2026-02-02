import { Request, Response, NextFunction } from "express";
import { sendError } from "@utils/response.util";
import logger from "@utils/logger.util";
import { CustomError } from "../types/error.types";

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  _next: NextFunction,
): Response => {
  logger.error(`Error: ${err.message} | Stack: ${err.stack}`);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Internal Server Error";
  return sendError(res, message, statusCode, {
    messageForUser: err.userMessage || message,
    stack: err.stack,
    endpoint: req.originalUrl,
    requestMethod: req.method,
    functionName: err.functionName,
  });
};

export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction,
): Response => {
  return sendError(res, `Route not found: ${req.originalUrl}`, 404, {
    messageForUser: "The requested resource was not found",
    endpoint: req.originalUrl,
    requestMethod: req.method,
  });
};
