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

        const response = await authenticationUser(encryptedData);
        console.log("Respuesta de la API ------>", response);
        
        if (response.status && response.status === 502) {
          throw new Error("Hubo un error. Inténtelo mas tarde");
        }
        if (response.data.status === false) {
          throw new Error(response.data.data.error.msg);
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
  pages: {
    signIn: "/login/",
  },
};
