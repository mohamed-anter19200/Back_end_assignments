import {Schema, model} from 'mongoose';

const messageSchema = new Schema({
    receiver:{type: Schema.Types.ObjectId,ref:"User", required: true},
    sender:{type: Schema.Types.ObjectId, ref:"User", required: false},
    content:{type: String, required: true, maxlength: 500, minlength: 5},
    attachmentPath :{type:String, default: null},
},{ timestamps: true });

export const Message = model('Message', messageSchema);