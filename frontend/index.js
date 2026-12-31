const form = document.querySelector("#form");

const sendingDataToBackend = async (userData) => {
  console.log("Sending:", userData);
  try {
    const response = await fetch("http://localhost:9000/api/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await response.json();
    console.log("Server response:", result);
  } catch (error) {
    console.log("Failing to send the data:", error.message);
  }
};

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const age = document.querySelector("#age").value;
  const password = document.querySelector("#password").value;
  const confirmPassword = document.querySelector("#confirmPassword").value;

  const userData = {
    name: name.trim(),
    email: email.trim(),
    age: parseInt(age),
    password: password.trim(),
    confirmPassword: confirmPassword.trim(),
  };

  // Call the function AFTER getting the form values
  await sendingDataToBackend(userData);
  
  form.reset();
});
