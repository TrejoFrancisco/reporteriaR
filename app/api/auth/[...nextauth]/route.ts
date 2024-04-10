import axios, { AxiosError } from "axios";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import JSEncrypt from "jsencrypt";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        user: { label: "Username", type: "text" },
        userSecret: { label: "Password", type: "password" },
      },

      async authorize(credentials, req) {
        const publicKeyPem = process.env.NEXT_PUBLIC_PUBLIC_KEY;
        const publicKey = new JSEncrypt();

        publicKey.setPublicKey(publicKeyPem as string);

        const encryptedUser = publicKey.encrypt(credentials?.user as string);
        const encryptedUserSecret = publicKey.encrypt(
          credentials?.userSecret as string
        );

        const encryptedData = {
          user: encryptedUser,
          userSecret: encryptedUserSecret,
        };

        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_WEB_SERVICES}/auth`,
            encryptedData,
            {
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
            }
          );
          const user = response.data.resultado.resultado;
          return user;
        } catch (error) {
          return null;
        }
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
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
