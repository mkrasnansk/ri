"use server";
import { connectCall } from "../connection";

export const getUsersList = async () => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const [result, fields] = await db.query(`select * from users;`, []);

    await db.end();

    return result;
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
