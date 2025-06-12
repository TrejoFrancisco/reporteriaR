"use client";

import { SideBarMenu } from "@/src/SideBar";
import { Menu } from "@/src/SideBar/types";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";

export const BurgerMenu = ({ menuData }: { menuData: Menu[] }) => {
  const [openSideBar, setOpenSideBar] = useState(false);

  return (
    <>
      <MenuIcon
        style={{ color: "#2b4b8c", cursor: "pointer" }}
        fontSize="large"
        onClick={() => setOpenSideBar(true)}
        sx={{
          display: { xs: "flex", xl: "none" },
        }}
      />

      <SideBarMenu
        openSideBar={openSideBar}
        setOpenSideBar={setOpenSideBar}
        menuData={menuData}
      />
    </>
  );
};
