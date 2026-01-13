import type {NextApiRequest, NextApiResponse} from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({error: `Method ${req.method} Not Allowed`});
  }
  try {
    const backendRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}verify-otp-mobile`,
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(req.body),
      }
    );

    const data = await backendRes.json();
    res.status(backendRes.status).json(data);
  } catch (error: any) {
    res.status(500).json({error: error.message || "Server error"});
  }
}
