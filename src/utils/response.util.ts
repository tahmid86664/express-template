import { Response } from "express";
import {
  SuccessResponse,
  ErrorResponse,
  ErrorResponseData,
} from "../types/response.types";

export const sendSuccess = <T = unknown>(
  res: Response,
  data: T | null = null,
  message: string = "Success",
  code: number = 200,
): Response<SuccessResponse<T>> => {
  const response: SuccessResponse<T> = {
    success: true,
    message,
    code,
    data,
  };
  return res.status(code).json(response);
};

export const sendError = (
  res: Response,
  message: string = "Internal Server Error",
  code: number = 500,
  data: ErrorResponseData = {},
): Response<ErrorResponse> => {
  const response: ErrorResponse = {
    success: false,
    message,
    code,
    data: {
      messageForUser: data.messageForUser || message,
      stack: process.env.NODE_ENV === "development" ? data.stack : null,
      endpoint: data.endpoint,
      requestMethod: data.requestMethod,
      functionName: data.functionName,
    },
  };
  return res.status(code).json(response);
};
