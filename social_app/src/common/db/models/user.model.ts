import {model,Schema} from "mongoose";
import {IUser , Gender} from "../../interfaces/user.interface";

const userSchema = new Schema<IUser>(
    {
    email: {type: String, unique: true, required: true, trim: true},
    password: {type: String, required: true , },
    userName: {type: String, required: true, trim:true , minlength: 6 , maxlength: 50},
    profilePicPath:{type: String},
    gender:{type: Number, enum: Gender , default: Gender.Male},
    isVerified: {type: Boolean, default: false},
    },
    {
        timestamps:true
    }
)

export const User =  model<IUser>("User", userSchema);