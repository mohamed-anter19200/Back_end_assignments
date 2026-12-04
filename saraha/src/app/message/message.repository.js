
import { Message } from "../../common/db/models/message.model.js";

export async function createMessage(receiver, sender, content, attachmentPath) {
    return await Message.create({
        receiver,
        sender: sender || null,
        content: content || null,
        attachmentPath: attachmentPath || null
    });
}
export async function deleteMessage(messageId, userId) {
    return await Message.deleteOne({
        _id: messageId,
        receiver: userId
    });
}


export async function getAllMessages(userId) {
    return await Message.find({ receiver: userId })
        .select("-receiver")
        .populate("sender", "userName profilePicPath")
}