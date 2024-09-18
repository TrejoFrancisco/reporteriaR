"use client";

import { useEffect, useState } from "react";
import Grow from "@mui/material/Grow";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import DashboardIcon from "@mui/icons-material/Dashboard";
import type { Session } from "next-auth";

import {
  Container,
  Box,
  Text,
  LinkGeneral,
  FormControlGeneral,
  PaginiationGeneral,
  LoadingPrimarySmall,
} from "@/src/styles";
import { ResponseDataDashboard } from "./interfaces";
import { TableDashboars } from "@/src/Tables/Dashboars";
import { useRouter } from "next/navigation";
import { getDashboardList } from "@/src/services/api/dashboards";
import { useSession } from "next-auth/react";

export const DashboardList = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [dataDasboard, setDataDashboard] =
    useState<ResponseDataDashboard | null>(null);
  const [paramsToGetData, setParamsToGetData] = useState({
    PageNumber: 1,
    RowsPerPage: 10,
    Search: "",
  });

  const handleRouter = (dashboardName: string) => {
    router.push(`/reporteria/dashboards/${dashboardName}`);
  };
  const { data: session } = useSession();

  const dashboardList = async () => {
    setLoading(true);
    const response = await getDashboardList(
      session?.user.access_token as string,
      paramsToGetData
    );

    console.log(response);
    

    if (response) {
      setDataDashboard(response);
      setLoading(false);
      return;
    }
    setLoading(false);
  };

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  };

  useEffect(() => {
    if (session?.user.access_token) dashboardList();
  }, [session?.user.access_token, paramsToGetData.PageNumber]);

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
              value={paramsToGetData.Search}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setParamsToGetData({
                  ...paramsToGetData,
                  Search: event.target.value,
                });
              }}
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
            dataDasboard &&
            dataDasboard?.TotalRecords > 1 &&
            dataDasboard.Dashboards.map((dashboard, index) => (
              <Grow
                key={dashboard.FIIDDASHBOARD}
                in={true}
                style={{ transformOrigin: "0 0 0" }}
                {...{ timeout: index * 400 }}
              >
                <LinkGeneral
                  href={`/reporteria/dashboards/${dashboard.FCNOMBREDASHBOARD}`}
                  target="_blank"
                >
                  <Box
                    padding="8px"
                    backgroundcolor="#fff"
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
                      <Text fontSize="0.75rem">
                        {dashboard.FDFECHACREACION}
                      </Text>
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

          {dataDasboard && dataDasboard.TotalRecords > 0 && (
            <PaginiationGeneral
              count={dataDasboard.TotalPages}
              page={paramsToGetData.PageNumber}
              onChange={handleChange}
            />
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
           backgroundcolor="#fff"
          radius="6px"
          columns="1fr"
          gridRows="1fr 80px"
          justifyitems="center"
        >
          {loading && <LoadingPrimarySmall />}
          {!loading && !dataDasboard && (
            <Text>Hubo un error. Inténtelo de nuevo.</Text>
          )}

          {!loading && dataDasboard && dataDasboard.TotalRecords < 1 && (
            <Text>Sin resultados</Text>
          )}
          {!loading && dataDasboard && dataDasboard?.TotalRecords > 1 && (
            <TableDashboars
              dataDashboards={dataDasboard.Dashboards}
              handleRouter={handleRouter}
            />
          )}

          {dataDasboard && dataDasboard.TotalRecords > 0 && (
            <PaginiationGeneral
              count={dataDasboard.TotalPages}
              page={paramsToGetData.PageNumber}
              onChange={handleChange}
            />
          )}
        </Container>
      </Container>
    </>
  );
};
