"use server";
import { connectCall } from "../connection";

export const getDefaultPlans = async () => {
  const db = await connectCall();
  if (!db) return { status: 500, message: "DB connection error" };

  try {
    const [result] = await db.query("CALL sp_get_all_plans()");

    await db.end();

    return {
      status: 200,
      message: "Success",
      data: result[0], // ← pole plánov s poliom walls (JSON)
    };
  } catch (err) {
    console.error(err);
    await db.end();
    return { status: 500, message: "DB error" };
  }
};
