// pages/api/get-ip.ts
import type { NextApiRequest, NextApiResponse } from "next";

// Helper: validate if IP is private/internal
function isPrivateIP(ip: string): boolean {
  return /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])|127\.|::1)/.test(ip);
}

// Main handler
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ ip?: string; message?: string }>
) {
  // Basic Authorization
  const authHeader = req.headers.authorization || "";
  const token = authHeader.split(" ")[1];

  if (token !== process.env.INTERNAL_API_TOKEN) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Get IP from header or socket
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    typeof forwarded === "string"
      ? forwarded.split(",")[0].trim()
      : req.socket.remoteAddress || "";

  // Reject private/internal IPs
  if (!ip || isPrivateIP(ip)) {
    return res.status(403).json({ message: "Forbidden: Internal IP" });
  }

  // Respond with valid public IP
  res.status(200).json({ ip });
}
