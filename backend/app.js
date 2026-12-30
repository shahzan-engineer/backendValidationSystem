import express from "express";
import cors from "cors"

const app = express()

app.use(cors())



app.post("/api/user", (req, res) => {


    // const { name, mail, age, password, confirmPassword } = req.body


    console.log(req.body)
   
   
    // res.send("Sb ready hai server aur db connected hai aur ready hai ik number ab kal frontend se data lena hai check krna hai ki data a rha hai ki nhi ")


    // jb mai postman se data bhejra hu to undefined a raha hai 


})

export { app }