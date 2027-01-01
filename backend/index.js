import dotenv from "dotenv/config";
import { app } from "./app.js";
import { connectToDatabase } from "./src/Db/index.db.js";
import { validateRegister } from "./src/middlewares/user.middlwwares.js";

const PORT = process.env.PORT || 2000



connectToDatabase()


connectToDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Facing error while starting the server", error.message);
    });
 