import { Request, Response, NextFunction } from 'express';
import { container } from '../inversify.config';
import { ILogger } from '../types/ILogger';
import { TYPES } from '../types/types';
import { AppError } from '../utils/appError';
import { isParsable } from '../utils/isJson';
import { ERROR_CODES, HTTP_STATUS } from '../utils/consts';

const logger = container.get<ILogger>(TYPES.ILogger);

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    _next: NextFunction
) => {
    let error = err;
    if (error instanceof AppError) {
        return res.status(error.statusCode).send({
            code: error.code,
            message: isParsable(error.message) ? JSON.parse(error.message) : error.message ,
        });
    }

    logger.error(`Unhandled Error: ${error.message}` + JSON.stringify(
        {
            path: req.path,
            method: req.method,
            error: error,
            stack: error.stack
        }
    ));


    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        code: ERROR_CODES.INTERNAL_SERVER_ERROR.code,
        message: ERROR_CODES.INTERNAL_SERVER_ERROR.message,
    });
};
