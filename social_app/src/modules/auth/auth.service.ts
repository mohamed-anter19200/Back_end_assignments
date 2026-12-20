import * as userRepository from '../../common/db/repositories/user.repository'
import { AppError } from '../../common/error/error';
import  bcrypt from 'bcrypt'
import { Gender } from '../../common/interfaces/user.interface';
import { generateAccessToken } from '../../common/utils/auth/auth';
interface RegisterDTO{
    userName: string;
    email: string;
    password: string;
    gender:Gender;    
}

interface LoginDTO{
    email: string;
    password: string;
}


export class AuthService {
   async register(data: RegisterDTO){
       const user = await userRepository.checkUserExist(data.email)
       if(user){
            throw new AppError('User already exists', 409)
       }
       data.password = await bcrypt.hash(data.password, 10)
       const createdUser = await userRepository.createUser(data)
       const {__v , password, ...rest} =  createdUser.toObject()

       return rest
    }

    async login(data:LoginDTO){
        const user = await userRepository.checkUserExist(data.email)
        if(!user){throw new AppError('User not found', 404)}

        const isPasswordValid = await bcrypt.compare(data.password, user.password)
        if(!isPasswordValid){ throw new AppError('Invalid credentials', 401)}

        return generateAccessToken({sub: user._id , email:user.email}, '1d')
    }
}