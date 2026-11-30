import dotenv from "dotenv";
dotenv.config();
import app from "./app.ts";
import { connectToDB } from "./config/db.ts";

connectToDB();

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});