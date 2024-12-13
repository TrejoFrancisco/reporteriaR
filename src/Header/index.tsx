"use client";

import React, { useEffect, useState } from "react";
import { ButtonPrimary } from "@/src//styles";
import MenuIcon from "@mui/icons-material/Menu";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { SideBarMenu } from "@/src/SideBar";
import { ContainerHeader } from "./styles";
import { decryptString } from "../utils/encripted";
import { tokenToObject } from "../utils/tokenToObject";
import { Usuario } from "./types";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import Fab from "@mui/material/Fab";
import Tooltip from "@mui/material/Tooltip";

export const Header = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [openSideBar, setOpenSideBar] = useState(false);

  const userName = () => {
    const decryptToken = decryptString(session?.user.access_token as string);
    if (decryptToken) {
      const infoUser = tokenToObject(decryptToken) as Usuario;
      return infoUser.NOMBRE;
    }
  };

  useEffect(() => {
    if (session?.user.access_token) {
      userName();
    }
  }, [session?.user.access_token]);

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

      <div className="space-x-2">
        <span className="font-bold inline-block text-gray-500">{userName()}</span>
        <Tooltip title="Cerrar sesión" placement="bottom" arrow>
          <Fab
            onClick={() =>
              signOut({ redirect: false }).then(() => router.push("/login"))
            }
            color="primary"
            aria-label="add"
            sx={{
              aspectRatio: "1 / 1",
              minHeight: 32,
              height: 32,
              width: 32,
              backgroundColor: "#2B4B8C",
              "&:hover": {
                backgroundColor: "#1B2F6B",
              },
            }}
          >
            <PowerSettingsNewIcon />
          </Fab>
        </Tooltip>
      </div>
    </ContainerHeader>
  );
};
