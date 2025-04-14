import { getBlogComments } from "@/app/actions/db/get/getBlogComments";

export async function POST(request) {
  const body = await request.json();
  console.log(body);
  try {
    const data = await getBlogComments(body);
    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
