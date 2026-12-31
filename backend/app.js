import express from "express";
import cors from "cors"
import { validateRegister } from "./src/middlewares/user.middlwwares.js"
const app = express()

app.use(express.json())

app.use(cors())

app.use(validateRegister)

app.post("/api/user/register", (req, res) => {

    const { name, email, age, password, confirmPassword } = req.body



    console.log(req.body)
    






})




export { app }