import React, { useEffect, useState } from "react";
import {
  Container,
  LinkGeneral,
  LoadingSecondarySmall,
  SeparatorSpan,
} from "@/src/styles";
import { Figure, ImageGeneral, Box } from "@/src/styles";
import RetoLogo from "@/src/images/logoRetoOficialBlanco.png";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { SideBarProps, MenuList } from "@/src/SideBar/types";
import axios from "axios";
import { useSession } from "next-auth/react";
import Grow from "@mui/material/Grow";
import { IconsSideBar } from "../utils/icons";

export const SideBarMenu = ({ openSideBar, setOpenSideBar }: SideBarProps) => {
  const { data: session } = useSession();
  const [dataMenu, setDataMenu] = useState<MenuList[]>([]);
  const [loading, setLoading] = useState(false);

  const getDataMenu = async (token: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}obtieneMenus`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDataMenu(response.data.resultado);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
  };

  useEffect(() => {
    if (session?.user.access_token) getDataMenu(session.user.access_token);
  }, [session?.user.access_token]);

  return (
    <Container
      backgroundColor="#1B2F6B"
      gridAreaBp1="1 / 1 / 3 / 2"
      position="absolute"
      padding="20px"
      flexDirection="column"
      alignitems="center"
      justify="start"
      left={openSideBar ? "0" : "-100%"}
      transition={"left 0.4s ease-in-out"}
      positionBp1="relative"
      transitionBp1="none"
      leftB1="0"
    >
      <Box
        height="auto"
        justify="space-between"
        marginBottom="24px"
        svgDisplayBp1="none"
        justifyContentBp1="center"
      >
        <Figure width="180px" height="auto">
          <ImageGeneral
            src={RetoLogo}
            alt="reto-company"
            style={{
              height: "100%",
              width: "100%",
            }}
          />
        </Figure>
        <CloseOutlinedIcon
          onClick={() => {
            setOpenSideBar(false);
          }}
          style={{
            cursor: "pointer",
            margin: "8px",
            color: "#fff",
            fontSize: "32px",
          }}
        />
      </Box>
      <SeparatorSpan
        marginBottom="12px"
        width="100%"
        borderTop="1px solid rgb(231, 232, 232)"
      />

      {loading ? (
        <Box height="calc(100% - 60px)">
          <LoadingSecondarySmall />
        </Box>
      ) : (
        dataMenu.map((item, index) => (
          <Grow
            key={item.idmenu}
            in={true}
            style={{ transformOrigin: "0 0 0" }}
            {...{ timeout: index * 400 }}
          >
            <LinkGeneral
              href={`/dashboard${item.ruta}`}
              onClick={() => setOpenSideBar(false)}
              display="grid"
              height="48px"
              justify="space-between"
              radius="6px"
              maxwidth="280px"
              padding="8px 10px"
              columns="10% 65% 10%"
              color="#fff"
              fontWeight="500"
              border="1px solid transparent"
              hovercolor="rgb(238, 238, 239)"
              hoverbackground="rgba(114, 117, 120, 0.08)"
              hoverbordercolor="rgba(137, 140, 142, 0.08)"
            >
              <IconsSideBar nameIcon="ReportGmailerrorredIcon"/>
              {item.nombremenu}
            </LinkGeneral>
          </Grow>
        ))
      )}
    </Container>
  );
};
