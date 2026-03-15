import { verifyPassword } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  providers: [
    CredentialsProvider({
      credentials: {},
      async authorize(credentials: Record<string, string> | undefined, req) {
        const client = await connectToDatabase();
        const db = client.db();

        const user = await db
          .collection("nextJSUsers")
          .findOne({ email: credentials?.email });

        if (!user) {
          client.close();
          throw new Error("No user found!");
        }

        const isValid = await verifyPassword(
          credentials?.password ?? "",
          user.password,
        );
        if (!isValid) {
          client.close();
          throw new Error("Could not log you in!");
        }

        client.close();
        return {
          id: user._id.toString(),
          email: user.email,
        };
      },
    }),
  ],
};
export default NextAuth(authOptions);
