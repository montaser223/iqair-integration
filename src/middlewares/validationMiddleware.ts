import { NextFunction, Request } from "express";
import { container } from "../inversify.config";
import { ILogger } from "../types/ILogger";
import { TYPES } from "../types/types";
import Joi from "joi";
import { AppError } from "../utils/appError";
import { ERROR_CODES } from "../utils/consts";

const logger = container.get<ILogger>(TYPES.ILogger);
export const queryValidation = (schema: Joi.ObjectSchema) => {
  return (req: Request, _: Response, next: NextFunction) => {
    const { error } = schema.validate(req.query, {
      abortEarly: false,
      allowUnknown: false,
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join("."),
        message: detail.message,
      }));

      logger.warn("Validation Error " + JSON.stringify(errors));

      throw new AppError(
        ERROR_CODES.VALIDATION_ERROR,
        JSON.stringify(errors)
      );
    }

    next();
  };
};
