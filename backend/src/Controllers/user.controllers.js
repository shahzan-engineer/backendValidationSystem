import { createError } from "../utils/apiError.utils.js"
import { createResponse } from "../utils/apiResponse.utils.js"
import { UserRegister } from "../Models/user.models.js"

const registerUser = async (req, res, next) => {



    const { name, email, age, password, confirmPassword } = req.body

    const fields = [name, email].map((field) => field.trim());

    const [normalizedName, trimmedEmail] = fields;

    const normalizedEmail = trimmedEmail.toLowerCase();




    const existedUser = await UserRegister.findOne({ email: normalizedEmail })

    if (existedUser) {

        return next(createError(409, "Account already exist !!! "))

    }

    const newUser = await UserRegister.create({
        name: normalizedName,
        email: normalizedEmail,
        age,
        password,
        confirmPassword
    })


    return res.status(201).json(
        createResponse(
            201,
            "You are successfully registered!!",
            {
                name: newUser.name,
                email: newUser.email,
                age: newUser.age
            }
        )
    );











}

export { registerUser }