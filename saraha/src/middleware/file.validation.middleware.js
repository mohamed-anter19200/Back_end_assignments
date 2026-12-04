import { AppError } from "../common/error/error.js";
import fs from "node:fs";
import { fileTypeFromBuffer } from "file-type";

export const fileValidation = async (req, res, next) => {
    try {
        if (!req.file) {return next();}

        const filePath = req.file.path;

        const buffer = fs.readFileSync(filePath);

        const type = await fileTypeFromBuffer(buffer);

        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/webp",
        ];

        if (!type || !allowedTypes.includes(type.mime)) {

            fs.unlinkSync(filePath);

            throw new AppError("Invalid file type", 400);
        }

        return next();

    } catch (error) {
        return next(error);
    }
};