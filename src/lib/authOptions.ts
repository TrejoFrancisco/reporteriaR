import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { encriptedString } from "@/src/utils/encripted";
import { authenticationUser } from "../services/api/auth";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        user: { label: "Username", type: "text" },
        userSecret: { label: "Password", type: "password" },
      },

      async authorize(credentials, req) {
        if (!credentials) {
          return null;
        }

        const encryptedUser = encriptedString(credentials?.user as string);
        const encryptedUserSecret = encriptedString(
          credentials?.userSecret as string
        );

        const encryptedData = {
          usuario: encryptedUser,
          password: encryptedUserSecret,
        };
        console.log(encryptedData);
        

        const response = await authenticationUser(encryptedData);

        if (!response.status) {
          throw new Error(response.data.message);
        }
        return response.data;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      return { ...token, ...user };
    },
    async session({ session, token }) {
      session.user = token as any;
      return session;
    },
  },
  session: {
    maxAge: 60 * 60 * 24, // 1 day in seconds
  },
  pages: {
    signIn: "/login/",
    signOut: "/logout",
  },
};
