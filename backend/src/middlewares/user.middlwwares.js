
const validateRegister = async (req, res, next) => {


    try {

        const { name, email, age, password, confirmPassword } = req.body

        const requiredFields = [name, email, password, confirmPassword].
        
        some((field) => {

            return !field || field.trim() === ""

        })

        if (!requiredFields) {

            res.status(400).json({
                success: false,
                message: "fields are empty  - Please fill"
            })
        }


        next()








    } catch (error) {

        // res.status(500).json({
        //     success : false , 
        //     message : "Facing internal server issue - please try again later" ,
        //     error : errro.message
        // })


    }


    //sbse phle mai validate runga koi fileds khaali na ho 
    //then uske baad dekhunga mai ki saari fields valid ho then 
    //phlus formats hi hu 





}

validateRegister()




export { validateRegister }