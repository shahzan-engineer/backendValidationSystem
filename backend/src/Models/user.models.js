import mongoose from "mongoose"


const userRegister = new mongoose.Schema({

    fullname: {
        type: String,
        trim: true,
        required: [true, "fullname is required "],
        minlength: [3, "name must be at least 3 characters"]

    },
    email: {
        type: String,
        unique: true,
        required: [true, "email is required"],
        index: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "please provide a valid email address"]
    },

    age: {
        type: Number,
        required: [true, "age  is required"],
        min: [13, "minimum age must be 13 "],
        max: [120, "invalid age"]

    },

    // ab password me ate hai yaha mujhe sekhna hasing bcrypt jo tum bataoge and the most importantly confirmation me kya krna hai 
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must be at least 8 characters"],
        select: false, // SECURITY: Jab bhi User.find() hoga, password by default nahi aayega
    },


    confirmPassword: {

        type: String,
        required: [true, "please confirm your password"],
        validate: {
            validator: function (el) {

                return el === this.password
            },
            message: "password does not match"
        }

    }

    //confirm password kabhi bhi save nhi hota 

    // ye validator ke baare me padho aur jaano pass ka kya scene hai pre hook post kaise kya krna hai aur kaha bcrypt krna hai aur validator functon ke bare me padho 


}, { timestamps: true })



export const UserRegister = mongoose.model("UserRegister", userRegister)