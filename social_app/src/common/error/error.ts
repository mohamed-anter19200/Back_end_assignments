import {NextFunction, Request, Response} from "express";

export class AppError extends Error {
    constructor(message: string, public statusCode: number) {
        super(message);
    }
}


export const globalErrorHandler = (err:AppError, req:Request, res:Response, next:NextFunction)=>{
    const  statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message,
        success:false,
        stack : err.stack
    });
}