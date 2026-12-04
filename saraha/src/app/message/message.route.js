// import {Router} from "express";
// import * as messageController from './message.controller.js'
// import {toBytes, uploadFile} from "../../common/services/multer/multer.js";
// import {fileValidation} from "../../middleware/file.validation.middleware.js";
// import {validationMiddleware} from "../../middleware/validation.middleware.js";
// import {createMessageDto, messageDto} from "./message.dto.js";
//
// export const messageRouter = Router()
//
// messageRouter.post(
//     "/",
//     uploadFile("attachment", toBytes(10, "MB")),
//     fileValidation,
//     validationMiddleware(createMessageDto),
//     messageController.sendMessage
// );
//
// messageRouter.post(
//     "/send-anymous",
//     uploadFile("attachment", toBytes(10, "MB")),
//     fileValidation,
//     messageController.sendMessage
// );
//
// messageRouter.get("/getAll/:_id",messageController.getAllMessages)







import { Router } from "express";

import * as messageController from "./message.controller.js";

import {
    toBytes,
    uploadFile
} from "../../common/services/multer/multer.js";

import { fileValidation } from "../../middleware/file.validation.middleware.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js";

import {
    createMessageDto,
    createAnonymousMessageDto
} from "./message.dto.js";

import {authGuard} from "../../middleware/auth.middleware.js";

export const messageRouter = Router();

messageRouter.post(
    "/send-public",
    uploadFile("attachment", toBytes(10, "MB")),
    fileValidation,
    authGuard,
    validationMiddleware(createMessageDto),
    messageController.sendMessage
);


messageRouter.post(
    "/send-anonymous",
    uploadFile("attachment", toBytes(10, "MB")),
    fileValidation,
    validationMiddleware(createAnonymousMessageDto),
    messageController.sendMessage
);

messageRouter.get(
    "/getAll",
    authGuard,
    messageController.getAllMessages
);

messageRouter.delete("/delete/:_id", authGuard, messageController.deleteMessage);