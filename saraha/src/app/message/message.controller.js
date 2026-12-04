import * as messageService from "./message.service.js";

export async function sendMessage(req, res, next) {
    try {
        const attachmentPath = req.file
            ? `uploads/${req.file.filename}`
            : null;
        const { receiver, content } = req.body;
        const sender = req.user?.id
        const message = await messageService.createMessage({
            receiver,
            sender,
            content,
            attachmentPath
        });

        return res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: message
        });

    } catch (err) {
        next(err);
    }
}


export async function getAllMessages(req, res, next) {
    try {
        const id = req.user?.id;
        const messages = await messageService.getAllMessages(id);
        return res.status(200).json({
            success: true,
            message: "Fetched all messages successfully",
            data: messages
        });

    } catch (err) {
        next(err);
    }
}

export async function deleteMessage(req, res, next) {
    try {
        const { _id } = req.params;
        const userId = req.user._id;
        const result = await messageService.deleteMessage(_id, userId);
        return res.status(200).json({
            success: true,
            message: "Message deleted successfully",
            data: result
        });

    } catch (err) {
        next(err);
    }
}