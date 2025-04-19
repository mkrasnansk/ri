"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectCall } from "../connection";

export const addCommentBlog = async (data) => {
  console.log(data, "ADD data");

  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const { blogId, message, fullname, email } = data;
    const props = [blogId, message, fullname, email];

    console.log(props, "props");

    const [result, fields] = await db.query(
      `CALL sp_insert_comment(?)
        `,
      [props]
    );

    await db.end();
    revalidatePath(`/blog/${blogId}`);
    revalidateTag("commentBlog");
    return {
      status: 200,
      message: "Success",
    };
  } catch (error) {
    console.log(error);
    await db.end();

    return {
      message: "Error",
      status: 500,
      ...(error.sqlState == "45000" ? { info: "spam" } : { info: "else" }),
    };
  }
};
