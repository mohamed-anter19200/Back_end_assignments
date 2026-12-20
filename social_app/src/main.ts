import express from "express"
import { globalErrorHandler} from "./common/error/error";
import "./common/db/connection"
import {authRouter} from "./modules/auth/auth.controller";
import { env } from "./common/config/env";
const app = express()

app.use(express.json())

app.use("/api/auth", authRouter);
app.use(globalErrorHandler)
app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`)
})