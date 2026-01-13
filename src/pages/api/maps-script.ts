// pages/api/maps-script.ts
import type { NextApiRequest, NextApiResponse } from "next";
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const apiKey = process.env.GOOGLE_MAPS_BACKEND_KEY;
  const url = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;

  try {
    const response = await fetch(url, { cache: "force-cache" });
    const text = await response.text();
    res.setHeader("Content-Type", "application/javascript");
    // Cache for 1 day in Vercel/Cloudflare/CDN
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");
    res.send(text);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch Google Maps script" });
  }
}

