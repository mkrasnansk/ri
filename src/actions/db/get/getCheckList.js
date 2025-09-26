"use server";
import { connectCall } from "../connection";

export const getCheckList = async () => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const [result, fields] = await db.query(`select * from messages order by created_at desc LIMIT 10;`, []);

    await db.end();

    return result;
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
