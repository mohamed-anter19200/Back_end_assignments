import {Request, Response,NextFunction, Router} from "express";
import {AuthService} from './auth.service'
export const authRouter = Router();

const authService = new AuthService()

authRouter.post("/register",
    async (req:Request , res:Response , next:NextFunction)=>{
        try{
            const newUser = await authService.register(req.body)
            res.status(201).json( {
                message:"User registered successfully",
                success:true,
                data:newUser
            })
        }catch(err){
            next(err)
        }
    }
)


authRouter.post("/login",
    (req:Request , res:Response , next:NextFunction)=>{
        try{
            const token = await authService.login(req.body)
            res.status(200).json({
                message:"User logged in successfully",
                success:true,
                data:{token}
            })
        }catch(err){
            next(err)
        }
    }
)