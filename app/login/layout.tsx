"use client";

import { Container, Figure, ImageGeneral, Box, Title } from "@/src/styles";
import RetoCompany from "@/src/images/reto-company.jpg";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginLoyout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const router = useRouter();

  // useEffect(() => {
  //   if (session) {
  //     router.push("/dashboard");
  //   }
  // }, [router, session]);

  return (
    <Container padding="12px" justify="space-between" flexWrap="wrap">
      <Box
        width="100%"
        widthBp2="50%"
        height="20%"
        heightBp2="100%"
        position="relative"
      >
        <Figure>
          <ImageGeneral
            src={RetoCompany}
            alt="reto-company"
            priority
            style={{
              height: "100%",
              width: "100%",
              borderRadius: "1rem",
              filter: "brightness(50%)",
              boxShadow: "rgba(0, 0, 0, 0.09) 0px 3px 12px",
            }}
          />
        </Figure>
        <Title position="absolute" color="white" textAlign="center">
          Bienvenido a Orion
        </Title>
      </Box>
      <Box width="100%" widthBp2="50%" height="75%" position="relative">
        {children}
      </Box>
    </Container>
  );
}
