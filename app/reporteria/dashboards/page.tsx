"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Grow from "@mui/material/Grow";
import axios from "axios";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import DashboardIcon from "@mui/icons-material/Dashboard";

import {
  Container,
  Box,
  Text,
  LinkGeneral,
  FormControlGeneral,
  PaginiationGeneral,
} from "@/src/styles";
import { Dashboard } from "./interfaces";
import { TableDashboars } from "@/src/Tables/Dashboars";
import { useRouter } from "next/navigation";
import { DateTime } from "luxon";

export default function Dasboards() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [dataDasboard, setDataDashboard] = useState<Dashboard[]>([]);

  const getDataDashboard = async (token: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Users/GetDashboard?PageNumber=1&RowsPerPage=2`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDataDashboard(response.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
  };

  const handleRouter = (dashboardName: string) => {
    router.push(`/reporteria/dashboards/${dashboardName}`);
  };
  useEffect(() => {
    if (session?.user.access_token) getDataDashboard(session.user.access_token);
  }, [session?.user.access_token]);

  return (
    <>
    <Container
      justify="center"
      display="grid"
      gridRows="auto 1fr"
      columns="1fr"
      overflow="auto"
      placeitems="center"
    >
      <Box
        height="auto"
        justify="center"
        flexwrap="wrap"
        gap="1rem"
        display="grid"
        columnsBp2="70px 50% 40%"
        aligncontent="center"
        alignitems="center"
        padding="1.5rem 2rem"
        justifyitems="center"
      >
        <DashboardIcon
          sx={{
            backgroundColor: "rgb(91, 160, 195, 0.2)",
            padding: 1,
            width: 70,
            height: 70,
            borderRadius: "6px",
            color: "rgb(91, 160, 195)",
          }}
        />
        <Box
          width="auto"
          height="auto"
          gap="0.5rem"
          flexDirection="column"
          alignitems="center"
          widthBp2="100%"
          alignitemsBp2="start"
        >
          <Text fontSize="1.5rem" maxwidth="500px" fontWeight="600">
            Dashboard
          </Text>

          <Text fontSize="1rem" textAlign="start" color="rgb(114, 117, 120)">
            Se muestran todos los Dashboard
          </Text>
        </Box>
        <FormControlGeneral variant="outlined" style={{ width: "100%" }}>
          <InputLabel htmlFor="outlined-adornment-text">
            Buscar dashboards
          </InputLabel>
          <OutlinedInput
            id="outlined-adornment-text"
            type="search"
            endAdornment={
              <InputAdornment position="end">
                <SearchIcon />
              </InputAdornment>
            }
            label="Buscar dashboards"
          />
        </FormControlGeneral>
      </Box>
      <Container
        display="grid"
        padding="24px"
        columns="repeat(auto-fit, minmax(230px, 320px))"
        gap="16px"
        overflow="auto"
        gridautorows="min-content"
        displayBp1="none"
        placeitems="center"
      >
        {!loading &&
          dataDasboard.length > 1 &&
          dataDasboard.map((dashboard, index) => (
            <Grow
              key={dashboard.FIIDDASHBOARD}
              in={true}
              style={{ transformOrigin: "0 0 0" }}
              {...{ timeout: index * 400 }}
            >
              <LinkGeneral
                href={`/dashboards/${dashboard.FIIDDASHBOARD}`}
                target="_blank"
              >
                <Box
                  padding="8px"
                  backgroundolor="#fff"
                  width="100%"
                  height="100%"
                  radius="6px"
                  boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
                  bordertop="3px solid #5BA0C3"
                  flexDirection="column"
                  gap="10px"
                >
                  <Text
                    fontSize="0.875rem"
                    width="28px"
                    height="28px"
                    backgroundcolor="#5BA0C3"
                    color="#fff"
                    borderradius="50%"
                    aligntems="center"
                    display="flex"
                    justify="center"
                  >
                    {dashboard.FIIDDASHBOARD}
                  </Text>
                  <Text
                    textAlign="center"
                    fontWeight="600"
                    fontSize="0.875rem"
                    color="#5BA0C3"
                    width="100%"
                    textoverflow="ellipsis"
                    overflow="hidden"
                    wspace="nowrap"
                  >
                    {dashboard.FCNOMBREDASHBOARD}
                  </Text>

                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Usuario creador:
                    </Text>
                    <Text fontSize="0.75rem">
                      {dashboard.FIIDUSUARIOCREADOR}
                    </Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Nombre de grupo:
                    </Text>
                    <Text fontSize="0.75rem">{dashboard.FCNOMBREGRUPO}</Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Fecha de creación:
                    </Text>
                    <Text fontSize="0.75rem">{dashboard.FDFECHACREACION}</Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Fecha de ultima actualización:
                    </Text>
                    <Text fontSize="0.75rem">
                      {dashboard.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
                    </Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Usuario ultima actualización:
                    </Text>
                    <Text fontSize="0.75rem">
                      {dashboard.FIIDUSUARIOULTIMAACTUALIZACION ?? "sin dato"}
                    </Text>
                  </Box>

                  <Text
                    fontSize="0.75rem"
                    textAlign="center"
                    wspace="nprmal"
                    height="auto"
                    color="#5290C4"
                    fontWeight="600"
                  >
                    {dashboard.FCDESCRIPCION}
                  </Text>
                </Box>
              </LinkGeneral>
            </Grow>
          ))}

        {!loading && dataDasboard.length > 0 && (
          <PaginiationGeneral count={10} />
        )}
      </Container>

      <Container
        padding="1.5rem 1.5rem 0 1.5rem"
        width="98%"
        height="97%"
        display="none"
        displayBp1="grid"
        justify="start"
        flexDirection="column"
        boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
        backgroundolor="#fff"
        radius="6px"
        columns="1fr"
        gridRows="1fr 80px"
        justifyitems="center"
      >
        {!loading && dataDasboard.length > 1 && (
          <TableDashboars
            dataDashboards={dataDasboard}
            handleRouter={handleRouter}
          />
        )}

        {!loading && dataDasboard.length > 0 && (
          <PaginiationGeneral count={10} />
        )}
      </Container>
    </Container>
    </>
  );
}
