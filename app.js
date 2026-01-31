import express from "express";
import mysql from "mysql2";
import { PORT } from "./config/index.js";
import { connectToDatabase } from "./config/database.js";
import { authRoute } from "./routes/auth_routes.js";

const app = express();
////////////// middleware  //////////////////
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  if (
    ["POST", "PUT", "PATCH"].includes(req.method) &&
    req.is("application/json")
  ) {
    express.json()(req, res, next);
  } else {
    next();
  }
});

///////////////  Routes  ////////////////
app.use(authRoute);
/////////////// Sql Connection /////////////////////

connectToDatabase().then(() => {
  app.listen(PORT, () => {
    console.log("App is listening on port : ", PORT);
  });
});

app.get("/", (req, res) => {
  res.json({
    message: "server is running",
  });
});
