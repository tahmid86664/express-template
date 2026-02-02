import Joi from "joi";
import { Request, Response, NextFunction } from "express";
import { sendError } from "@utils/response.util";

/**
 * Validates request body, query, or params against a Joi schema
 */
export const validate = (
  schema: Joi.ObjectSchema,
  property: "body" | "query" | "params" = "body",
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");
      sendError(res, errorMessage, 400, {
        messageForUser: "Validation failed. Please check your input.",
        endpoint: req.originalUrl,
        requestMethod: req.method,
        functionName: "validate",
      });
      return;
    }

    req[property] = value;
    next();
  };
};
