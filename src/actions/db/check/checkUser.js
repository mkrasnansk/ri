"use server";

import { connectCall } from "../connection";

export const checkUser = async (email) => {
  const db = await connectCall();
  try {
    const [result, fields] = await db.execute(
      `select * from users where email = ?`,
      [email]
    );

    await db.end();
    const { id, role } = result[0];
    return result.length ? { id, role } : false;
  } catch (error) {
    await db.end();

    return false;
  }
};
// withoutVal
