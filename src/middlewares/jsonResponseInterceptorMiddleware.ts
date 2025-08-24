import { NextFunction, Request, Response, Send } from "express";


export const jsonResponseInterceptor =  (req: Request, res: Response, next: NextFunction)=>{
    const originalJson = res.json;
    res.json = function (data): Response<any, Record<string, any>>{
		return originalJson.call(this, {
            Result: {
                ...data
            }
        });
	};
    next();
}