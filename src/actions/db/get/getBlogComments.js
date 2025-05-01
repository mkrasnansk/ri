"use server";
import { connectCall } from "../connection";

export const getBlogComments = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const { blogId } = data;
    const props = [blogId];

    const [result, fields] = await db.query(
      `CALL sp_get_comments_for_blog(?)
        `,
      [props]
    );

    await db.end();

    return {
      data: result[0],
      status: 200,
      message: "Success",
    };
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
