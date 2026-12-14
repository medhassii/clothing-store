import express from "express";
import pool from "./config/db.js";

const app = express();
const PORT = Number(process.env.PORT) || 8000;

app.get("/", (req, res) => {
    res.send("The Blush Edit API is running");
});

async function startServer() {
    try {
        await pool.query("SELECT 1");

        console.log("PostgreSQL connected successfully");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}

startServer();