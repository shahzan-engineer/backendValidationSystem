import express from "express";
import cors from "cors"
import { validateRegister } from "./src/middlewares/user.middlwwares.js"
import { errorHandler } from "./src/middlewares/errorHandler.middleware..js";
import { registerUser } from "./src/Controllers/user.controllers.js";
const app = express()

app.use(express.json())

app.use(cors())



app.post("/api/user/register", validateRegister, registerUser)

app.use(errorHandler)


export { app }