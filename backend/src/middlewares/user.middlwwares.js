import { createError } from "../utils/apiError.utils.js"

const validateRegister = (req, res, next) => {


    try {

        const { name, email, age, password, confirmPassword } = req.body

        const requiredFields = [name, email, password, confirmPassword].

            some((field) => {

                return typeof field !== "string" || field.trim() === ""

            })

        if (requiredFields) {

          return next(createError(400, "All field are required"))
           
        }


        next()


    } catch (error) {

        return next(error)


    }

}




export { validateRegister }