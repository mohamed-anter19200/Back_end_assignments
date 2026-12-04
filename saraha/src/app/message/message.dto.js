


import { z } from "zod";
import { Types } from "mongoose";

const objectIdSchema = z.string()
    .length(24)
    .refine(
        (val) => Types.ObjectId.isValid(val),
        { message: "Invalid ObjectId" }
    );

const messageContentSchema = z.string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(500, "Message cannot exceed 500 characters")
    .optional();

const createMessageSchema = z.object({
    receiver: objectIdSchema,
    content: messageContentSchema
});

export const createMessageDto = createMessageSchema;

export const createAnonymousMessageDto = createMessageSchema;
