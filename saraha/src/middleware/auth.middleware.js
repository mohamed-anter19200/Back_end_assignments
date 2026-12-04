import {AppError} from "../common/error/error.js";
import jwt from "jsonwebtoken";
import {encryption_key} from "../config/config.js";

export function authGuard(req, res, next){
    try{
        const authorization = req.headers.authorization // "Bearer token_value"
        if(!authorization){
            throw new AppError("you're not authorized , please log in");
        }
        const token = authorization.split(' ')[1]; // "token"
        if(!token){
            throw new AppError("token required, please log in");
        }

        const payload = jwt.verify(token, encryption_key);
        req.user = payload;
        next();
    }catch(err){
        next(err);
    }
}