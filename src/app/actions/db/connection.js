"use server";
import mysql from "mysql2/promise";

export const connectCall = async () => {
  try {
    const access = {
      host: process.env.MYSQL_HOST,
      port: process.env.MYSQL_PORT,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
    };

    const connection = await mysql.createConnection(access);
    return connection;
  } catch (err) {
    console.log("Database connection failed:", err.message);
    return false;
  }
};
