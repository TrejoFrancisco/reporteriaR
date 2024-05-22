import axios, { AxiosError } from "axios";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { encriptedString } from "@/src/utils/encripted";
import https from 'https';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        user: { label: "Username", type: "text" },
        userSecret: { label: "Password", type: "password" },
      },

      async authorize(credentials, req) {
        const encryptedUser = encriptedString(credentials?.user as string);
        const encryptedUserSecret = encriptedString(
          credentials?.userSecret as string
        );

        const encryptedData = {
          usuario: encryptedUser,
          password: encryptedUserSecret,
        };

        const httpsAgent = new https.Agent({  
          rejectUnauthorized: false
        });
        
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_WEB_SERVICES}auth/login`,
            encryptedData,
            {
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
            }
          );
          const user = response.data.data;
          return user;
        } catch (error) {
          const errorAxios = error as AxiosError;
          console.log(errorAxios);
          
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl, session }: any) {
      // Si el usuario intenta acceder a /login y ya tiene sesión, redirigir a /dashboard
      if (url.startsWith(baseUrl + "/login") && session) {
        return baseUrl + "/dashboard";
      }
      // Redirigir a la URL solicitada o al baseUrl si no se especificó ninguna URL
      return url.startsWith(baseUrl) ? url : baseUrl;
    },
    async jwt({ token, user }: any) {
      return { ...token, ...user };
    },
    async session({ session, token }: any) {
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
