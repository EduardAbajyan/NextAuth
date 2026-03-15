import { verifyPassword } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  sessions: {
    strategy: "jwt",
    maxAge: 60,
    updateAge: 0,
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
