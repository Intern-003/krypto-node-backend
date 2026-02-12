import express from "express";
import routes from "./routes.js";

const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Register routes
app.use("/api", routes);

// Start server
app.listen(port, () => console.log(`Node server running at http://localhost:${port}`));