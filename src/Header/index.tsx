"use client";

import React, { useState } from "react";
import { ButtonPrimary, Container } from "@/src//styles";
import MenuIcon from "@mui/icons-material/Menu";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { SideBarMenu } from "@/src/SideBar";
import { ContainerHeader } from "./styles";

export const Header = () => {
  const router = useRouter();
  const [openSideBar, setOpenSideBar] = useState(false);

  return (
    <ContainerHeader>
      <MenuIcon
        style={{ color: "#2b4b8c", cursor: "pointer" }}
        fontSize="large"
        onClick={() => setOpenSideBar(true)}
        sx={{
          display: { xs: "flex", xl: "none" },
        }}
      />

      <SideBarMenu openSideBar={openSideBar} setOpenSideBar={setOpenSideBar} />

      <ButtonPrimary
        variant="contained"
        onClick={() =>
          signOut({ redirect: false }).then(() => router.push("/login"))
        }
      >
        Cerrar sesión
      </ButtonPrimary>
    </ContainerHeader>
  );
};
