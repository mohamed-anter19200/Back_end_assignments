// import * as messageRepository from './message.repository.js'
// import * as userRepository from '../user/user.repository.js'
// import { userNotFound } from "../../common/error/error.js";
// import fs from "node:fs/promises"
//
// export async function createMessage(messageData) {
//     const { receiver,sender, content, attachmentPath } = messageData;
//     const user = await userRepository.findUserById(receiver);
//     if (!user) {
//         if (attachmentPath) {
//             await fs.unlink(attachmentPath).catch(() => {});
//         }
//         throw userNotFound;
//     }
//     return messageRepository.createMessage(receiver,sender, content, attachmentPath);
// }
//
//
// export async function getAllMessages(_id) {
//     const user = await userRepository.findUserById(_id);
//     if (!user) {
//         throw userNotFound;
//     }
//
//     return await messageRepository.getAllMessages(_id)
// }



import * as messageRepository from "./message.repository.js";
import * as userRepository from "../user/user.repository.js";
import { userNotFound } from "../../common/error/error.js";
import fs from "node:fs/promises";

export async function createMessage(messageData) {
    const { receiver, sender, content, attachmentPath } = messageData;
    const user = await userRepository.findUserById(receiver);
        if (!user) {
            if (attachmentPath) {
                await fs.unlink(attachmentPath).catch(() => {});
            }
            throw userNotFound;
        }
        if (!content) {new Error("Message must contain content or attachment");}
        return await messageRepository.createMessage(
            receiver,
            sender,
            content,
            attachmentPath
        );
}

export async function getAllMessages(userId) {
    const user = await userRepository.findUserById(userId);
    if (!user) {
        throw userNotFound;
    }
    return await messageRepository.getAllMessages(userId);
}

export async function deleteMessage(messageId, userId) {
    const user = await userRepository.findUserById(userId);
    if (!user) {
        throw userNotFound;
    }
    const result = await messageRepository.deleteMessage(
        messageId,
        userId
    );
    if (result.deletedCount === 0) {
        throw messageNotFound;
    }
    return result;
}