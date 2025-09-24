"use server";
import { connectCall } from "../connection";

export const getTeamMembers = async () => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const [result, fields] = await db.query(`select * from team;`, []);

    await db.end();

    return {
      data: result,
      status: 200,
      message: "Success",
    };
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
