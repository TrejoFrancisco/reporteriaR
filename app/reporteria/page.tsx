"use client";

import { Container } from "@/src/styles";
import { useSession, signIn } from "next-auth/react";
export default function Home() {
  const { data: session, status } = useSession();

  return <Container >Contenido Dashboard</Container>;
}
