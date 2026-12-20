import {Types} from "mongoose";

export enum Gender {
    Male = 0,
    Female = 1
}

export interface IUser {
    _id?: string | Types.ObjectId;
    email: string;
    password: string;
    userName: string;
    profilePicPath?: string;
    gender: Gender;
    isVerified?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
