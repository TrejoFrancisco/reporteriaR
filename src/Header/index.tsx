import React from "react";
import { ButtonPrimary, Container } from "@/src//styles";
import { HeaderProps } from "@/src/Header/types";
import MenuIcon from "@mui/icons-material/Menu";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
export const Header = ({ openSideBar, setOpenSideBar }: HeaderProps) => {
  const router = useRouter();
  return (
    <Container
      gridAreaBp1="1 / 2 / 2 / 3"
      boxShadow="rgba(137, 140, 142, 0.06) 0px 4px 3px, rgba(114, 117, 120, 0.07) 0px 2px 5px"
      justify="space-between"
      padding="0 10px"
      svgDisplayBp1="none"
      justifyContentBp1="flex-end"
      backgroundolor="rgb(255, 255, 255, 0.9)"
      zindex="1"
    >
      <MenuIcon
        style={{ color: "#2b4b8c", cursor: "pointer" }}
        fontSize="large"
        onClick={() => setOpenSideBar(true)}
      />
      <ButtonPrimary
        variant="contained"
        onClick={() =>
          signOut({ redirect: false }).then(() => router.push("/login"))
        }
      >
        Cerrar sesión
      </ButtonPrimary>
    </Container>
  );
};
