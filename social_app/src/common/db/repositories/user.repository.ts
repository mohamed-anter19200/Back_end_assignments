import {IUser} from "../../interfaces/user.interface";
import {User} from "../models/user.model";

export async function createUser(data:IUser){
    return await User.create(data)
}

export async function checkUserExist(email:string) {
    return await User.findOne({email: email})
}