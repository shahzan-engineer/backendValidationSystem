import mongoose from "mongoose"
import express from "express"

const PORT = process.env.PORT || 2000

const connectToDatabase = async () => {

    try {

        const connectionInstance = await mongoose.connect(process.env.MONGODB_URL)

        if (connectionInstance) {

            console.log("Congratulation Db has been connected !!", connectionInstance.connection.host)

        }


    } catch (error) {

        console.log("Connection failed while connecting to db", error.message)

    }

}

export {connectToDatabase}