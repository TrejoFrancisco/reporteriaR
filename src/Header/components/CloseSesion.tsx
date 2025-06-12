"use client";

import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import Fab from "@mui/material/Fab";
import Tooltip from "@mui/material/Tooltip";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export const CloseSesion = () => {
  const router = useRouter();

  return (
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
  );
};
