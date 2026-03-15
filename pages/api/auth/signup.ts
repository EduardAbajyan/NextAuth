import connectToDatabase from "@/lib/db";
import { NextApiRequest, NextApiResponse } from "next";
import { hashedPassword } from "@/lib/auth";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { method } = req;

  if (method !== "POST") {
    res.status(405).json({ message: "Method not allowed" });
    return;
  }
  const { email, password } = req.body;
  if (
    !email ||
    !email.includes("@") ||
    !password ||
    password.trim().length < 7
  ) {
    res.status(422).json({ message: "Invalid input" });
    return;
  }

  const hashedPasswordValue = await hashedPassword(password);

  const client = await connectToDatabase();
  const db = client.db();

  const existingUser = await db.collection("nextJSUsers").findOne({ email });
  if (existingUser) {
    res.status(422).json({ message: "User already exists" });
    client.close();
    return;
  }

  const result = await db
    .collection("nextJSUsers")
    .insertOne({ email, password: hashedPasswordValue });

  res.status(201).json({ message: "User created", userId: result.insertedId });
}
