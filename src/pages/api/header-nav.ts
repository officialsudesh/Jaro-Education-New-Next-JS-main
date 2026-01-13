// import type {NextApiRequest, NextApiResponse} from "next";

// export default async function handler(
//   req: NextApiRequest,
//   res: NextApiResponse
// ) {
//   if (req.method !== "POST") {
//     res.setHeader("Allow", ["POST"]);
//     return res.status(405).json({error: `Method ${req.method} Not Allowed`});
//   }
//   try {
//     const wpRes = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_API_URL}header-nav`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     const data = await wpRes.json();
//     res.status(200).json(data);
//   } catch (error) {
//     res.status(500).json({error: "Something went wrong"});
//   }
// }

import type {NextApiRequest, NextApiResponse} from "next";

let cache: any = null;
let cacheTime = 0;
// const CACHE_DURATION = 1000 * 60 * 60 * 24; // 1 day in milliseconds
const CACHE_DURATION = 1000 * 60 * 10;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({error: `Method ${req.method} Not Allowed`});
  }

  const now = Date.now();

  // Serve cached response if still valid
  if (cache && now - cacheTime < CACHE_DURATION) {
    return res.status(200).json(cache);
  }

  try {
    const wpRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}header-nav`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await wpRes.json();

    // Update cache
    cache = data;
    cacheTime = now;

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({error: "Something went wrong"});
  }
}
