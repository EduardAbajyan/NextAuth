import { hashedPassword, verifyPassword } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "PATCH")
    return res.status(405).json({ message: "Method not allowed" });

  const session = await getServerSession(req, res, authOptions);
  if (!session) return res.status(401).json({ message: "Not authenticated" });

  const email = session.user?.email ?? "";
  const { oldPassword, newPassword } = req.body;

  const client = await connectToDatabase();
  const db = client.db();
  
  const user = await db.collection("nextJSUsers").findOne({ email });
  if (!user) {
    client.close();
    return res.status(404).json({ message: "User not found" });
  }

  const isValid = await verifyPassword(oldPassword, user.password);
  if (!isValid) {
    client.close();
    return res.status(403).json({ message: "Invalid password" });
  }

  const hashedNewPassword = await hashedPassword(newPassword);
  await db
    .collection("nextJSUsers")
    .updateOne({ email }, { $set: { password: hashedNewPassword } });
  client.close();
  return res.status(200).json({ message: "Password updated successfully" });
}
