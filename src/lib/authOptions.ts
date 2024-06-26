import axios, { AxiosError } from "axios";
import NextAuth, { AuthOptions, NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { encriptedString } from "@/src/utils/encripted";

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