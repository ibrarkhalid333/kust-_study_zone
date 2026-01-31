import mysql from "mysql2/promise";
import { dbConfig } from "./dbConfig.js";
export const connectToDatabase = async () => {
  const pool = mysql.createPool(dbConfig);
  try {
    const connection = await pool.getConnection();
    console.log("Connected to Mysql Database");
    connection.release();
  } catch (err) {
    console.error(`database connection failed ${err}`);
    return false;
  }
};
