"use server";
import { connectCall } from "../connection";

export const saveNewPlan = async (data) => {
  console.log(data);

  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }

  try {
    const { name, rows, cols, cellSize, walls } = data;

    // zavoláme procedúru
    await db.query(`CALL sp_save_plan(?,?,?,?,?)`, [
      name,
      rows,
      cols,
      cellSize,
      JSON.stringify(walls),
    ]);

    await db.end();

    return { status: 200, message: "Plan saved" };
  } catch (err) {
    console.error(err);
    await db.end();
    return { status: 500, message: "DB error" };
  }
};
