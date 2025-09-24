"use server";

import { connectCall } from "../connection";

export const addUser = async (user) => {
  const fullname = user.name;
  const email = user.email;

  const db = await connectCall();
  try {
    const [result, fields] = await db.execute(
      `
            INSERT INTO users (fullname,email)
            VALUES (?,?);
            `,
      [fullname, email]
    );

    await db.end();
    return { id: result.insertId };
  } catch (error) {
    await db.end();
    return { message: "error", status: 501 };
  }
};
