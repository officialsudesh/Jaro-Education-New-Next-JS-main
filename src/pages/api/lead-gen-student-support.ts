// pages/api/faq.ts
import type {NextApiRequest, NextApiResponse} from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({message: "Method Not Allowed"});
  }

  try {
    const wpRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}page/lead-gen-student-support`,
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(req.body),
      }
    );

    const data = await wpRes.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({message: "Internal Server Error"});
  }
}
