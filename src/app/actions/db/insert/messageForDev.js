"use server";
import { connectCall } from "../connection";

export const messageForDev = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const { message, url } = data;
    const props = [url, message];

    console.log(props, "props");

    const [result, fields] = await db.query(
      `CALL sp_insert_message(?)
        `,
      [props]
    );

    await db.end();

    return {
      status: 200,
      message: "Success",
    };
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
