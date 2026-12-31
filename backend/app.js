import express from "express";
import cors from "cors"
import { validateRegister } from "./src/middlewares/user.middlwwares.js"
import { createResponse } from "./src/utils/apiResponse.utils.js";
import { errorHandler } from "./src/middlewares/errorHandler.middleware..js";
const app = express()

app.use(express.json())

app.use(cors())



app.post("/api/user/register", validateRegister, (req, res) => {


    const response = createResponse(200, "Logged in successfully !!", req.body)



    res.status(response.statusCode).json({ response })




})

app.use(errorHandler)


export { app }