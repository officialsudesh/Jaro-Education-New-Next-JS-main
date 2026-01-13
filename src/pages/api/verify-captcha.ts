// import type {NextApiRequest, NextApiResponse} from "next";

// export default async function handler(
//   req: NextApiRequest,
//   res: NextApiResponse
// ) {
//   if (req.method !== "POST") return res.status(405).end();

//   const {token} = req.body;
//   if (!token) {
//     return res.status(400).json({success: false, message: "Missing token"});
//   }

//   try {
//     const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`;
//     const response = await fetch(verifyUrl, {method: "POST"});
//     const data = await response.json();

//     if (data.success) {
//       return res.status(200).json({success: true});
//     } else {
//       return res.status(400).json({success: false, data});
//     }
//   } catch (error) {
//     return res.status(500).json({success: false, error});
//   }
// }
