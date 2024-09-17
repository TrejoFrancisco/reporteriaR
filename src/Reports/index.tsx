"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import Grow from "@mui/material/Grow";
import SearchIcon from "@mui/icons-material/Search";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";

import {
  Container,
  Box,
  Text,
  FormControlGeneral,
  PaginiationGeneral,
  LoadingPrimarySmall,
} from "@/src/styles";
import { DataReportResponse } from "./interfaces";
import { TableReports } from "@/src/Tables/Reports";
import { getDataReport } from "../services/api/reports";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";

export const ListReports = async() => {

  // const data = await getServerSession(authOptions);
  
  // console.log(data?.user.access_token);
  const { data: session } = useSession();
  
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [dataReport, setDataReport] = useState<DataReportResponse | null>(null);
  const [paramsToGetData, setParamsToGetData] = useState({
    PageNumber: 1,
    RowsPerPage: 10,
    Search: "",
  });

  const getListReport = async () => {
    setLoading(true);
    const response = await getDataReport(
      session?.user.access_token as string,
      paramsToGetData
    );
    if (response) {
      setDataReport(response);
      setLoading(false);
      return;
    }
    setLoading(false);
  };

  const handleRouter = (reportName: string, id: number) => {
    router.push(`/reporteria/reportes/${reportName}/${id}`);
  };

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  };

  useEffect(() => {
    if (session?.user.access_token) {
      getListReport();
    }
  }, [session?.user.access_token]);
  // console.log("render desde el server");
  return (


    
    <>
      <div className="grid grid-rows-[auto_1fr_60px] grid-cols-1 place-items-center relative w-full h-full"
      >
        <Box
          height="auto"
          justify="center"
          flexwrap="wrap"
          gap="1rem"
          display="grid"
          columnsBp2="70px 50% 40%"
          padding="1.5rem 2rem"
          justifyitems="center"
          justifyitemsBp2="start"
        >
          <InsertChartIcon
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
              Reportes
            </Text>

            <Text fontSize="1rem" textAlign="start" color="rgb(114, 117, 120)">
              Se muestran todos los reportes
            </Text>
          </Box>

          <FormControlGeneral variant="outlined" style={{ width: "100%" }}>
            <InputLabel htmlFor="outlined-adornment-text">
              Buscar reportes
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
                  <Tooltip title="Buscar" placement="top" arrow>
                    <IconButton onClick={() => getListReport()}>
                      <SearchIcon />
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              }
              label="Buscar reportes"
            />
          </FormControlGeneral>
        </Box>
        <Container
          display="grid"
          columns="repeat(auto-fit, minmax(230px, 320px))"
          gap="16px"
          gridautorows="min-content"
          displayBp1="none"
          placeitems="center"
          padding="1.5rem"
        >
          {loading && <LoadingPrimarySmall />}
          {!loading && !dataReport && (
            <Text>Hubo un error. Inténtelo de nuevo.</Text>
          )}
          {!loading && dataReport && dataReport.Reportes?.length < 1 && (
            <Text>Sin resultados</Text>
          )}

          {!loading &&
            dataReport &&
            dataReport.Reportes?.length > 0 &&
            dataReport.Reportes.map((report, index) => (
              <Grow
                key={report.FIIDREPORTE}
                in={true}
                style={{ transformOrigin: "0 0 0" }}
                {...{ timeout: index * 400 }}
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
                  onClick={() =>
                    handleRouter(report.FCNOMBREREPORTE, report.FIIDREPORTE)
                  }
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
                    {report.FIIDREPORTE}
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
                    {report.FCNOMBREREPORTE}
                  </Text>

                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Usuario creador:
                    </Text>
                    <Text fontSize="0.75rem">{report.FIIDUSUARIOCREADOR}</Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Nombre de grupo:
                    </Text>
                    <Text fontSize="0.75rem">{report.FCNOMBREGRUPO}</Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Fecha de creación:
                    </Text>
                    <Text fontSize="0.75rem">{report.FDFECHACREACION}</Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Fecha de ultima actualización:
                    </Text>
                    <Text fontSize="0.75rem">
                      {report.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
                    </Text>
                  </Box>
                  <Box height="auto" flexwrap="wrap" justify="space-between">
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Usuario ultima actualización:
                    </Text>
                    <Text fontSize="0.75rem">
                      {report.FIIDUSUARIOULTIMAACTUALIZACION ?? "sin dato"}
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
                    {report.FCDESCRIPCION}
                  </Text>
                </Box>
              </Grow>
            ))}
        </Container>

        {dataReport && dataReport.TotalRecords > 0 && (
          <PaginiationGeneral
            count={dataReport?.TotalPages}
            sx={{
              order: 2,
              display: { xs: "flex", md: "none" },
            }}
            onChange={handleChange}
            page={paramsToGetData.PageNumber}
          />
        )}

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
          gridRows="1fr 80px"
          columns="1fr"
          justifyitems="center"
        >
          {loading && <LoadingPrimarySmall />}
          {!loading && !dataReport && (
            <Text>Hubo un error. Inténtelo de nuevo.</Text>
          )}
          {!loading && dataReport && dataReport.TotalRecords < 1 && (
            <Text>Sin resultados</Text>
          )}

          {!loading && dataReport && dataReport.TotalRecords > 0 && (
            <TableReports
              dataRepors={dataReport.Reportes}
              handleRouter={handleRouter}
            />
          )}

          {dataReport && dataReport.TotalRecords > 0 && (
            <PaginiationGeneral
              count={dataReport?.TotalPages}
              page={paramsToGetData.PageNumber}
              onChange={handleChange}
            />
          )}
        </Container>
      </div>
      <Tooltip title="Agregar un nuevo reporte" placement="top" arrow>
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            zIndex: 2,
            position: "fixed",
            right: "5%",
            bottom: "5%",
            backgroundColor: "#2B4B8C",
            "&:hover": {
              backgroundColor: "#1B2F6B",
            },
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>
    </>
  );
};
