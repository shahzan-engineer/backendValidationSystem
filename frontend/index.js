const form = document.querySelector("#form")
const usersData = []

form.addEventListener("submit", function (e) {

    e.preventDefault()



    const name = document.querySelector("#name").value
    const email = document.querySelector("#email").value
    const age = document.querySelector("#age").value
    const password = document.querySelector("#password").value
    const confirmPassword = document.querySelector("#confirmPassword").value


    usersData.push({
        name: name.trim(),
        email: email.trim(),
        age: parseInt(age),
        password: password.trim(),
        confirmPassword: confirmPassword.trim()

    })








    form.reset()

    /// i know aur validations add kri ja skti hai but html me basic sa hai already now lets go to backend

})




const sendingDataToBackend = async () => {


    console.log(usersData)

    try {

        const response = await fetch

            ("http://localhost:9000/api/user", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"
                },

                body: JSON.stringify(usersData)
            })




    } catch (error) {

        console.log("Failing to send the data", error.message)

    }


}

sendingDataToBackend()