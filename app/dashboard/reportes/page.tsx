"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import Grow from "@mui/material/Grow";
import axios from "axios";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

import { Container, Box, Text } from "@/src/styles";
import { Report } from "./interfaces";
import { TableReports } from "@/src/Tables/Reports";

export default function Reports() {
  const router = useRouter();
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [dataReport, setDataReport] = useState<Report[]>([]);

  const getDataResport = async (token: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}getReportes`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDataReport(response.data.resultado);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
  };
  const handleRouter = (reportName: string, id: string) => {
    router.push(`/dashboard/reportes/${reportName}/${id}`);
  };

  useEffect(() => {
    if (session?.user.access_token) getDataResport(session.user.access_token);
  }, [session?.user.access_token]);

  return (
    <>
      <Backdrop open={loading} sx={{ color: "#fff", zIndex: 1 }}>
        <CircularProgress color="inherit" />
      </Backdrop>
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
          dataReport.length > 1 &&
          dataReport.map((report, index) => (
            <Grow
              key={report.fiidreporte}
              in={true}
              style={{ transformOrigin: "0 0 0" }}
              {...{ timeout: index * 400 }}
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
                onClick={() => handleRouter(report.fcnombrereporte, report.fiidreporte)}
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
                  {report.fiidreporte}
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
                  {report.fcnombrereporte}
                </Text>

                <Box height="auto" flexwrap="wrap" justify="space-between">
                  <Text fontSize="0.75rem" color="#b5b5b5">
                    Usuario creador:
                  </Text>
                  <Text fontSize="0.75rem">{report.fiidusuariocreador}</Text>
                </Box>
                <Box height="auto" flexwrap="wrap" justify="space-between">
                  <Text fontSize="0.75rem" color="#b5b5b5">
                    Nombre de grupo:
                  </Text>
                  <Text fontSize="0.75rem">{report.fcnombregrupo}</Text>
                </Box>
                <Box height="auto" flexwrap="wrap" justify="space-between">
                  <Text fontSize="0.75rem" color="#b5b5b5">
                    Fecha de creación:
                  </Text>
                  <Text fontSize="0.75rem">{report.fdfechacreacion}</Text>
                </Box>
                <Box height="auto" flexwrap="wrap" justify="space-between">
                  <Text fontSize="0.75rem" color="#b5b5b5">
                    Fecha de ultima actualización:
                  </Text>
                  <Text fontSize="0.75rem">
                    {report.fdfechaultimaactualizacion ?? "sin dato"}
                  </Text>
                </Box>
                <Box height="auto" flexwrap="wrap" justify="space-between">
                  <Text fontSize="0.75rem" color="#b5b5b5">
                    Usuario ultima actualización:
                  </Text>
                  <Text fontSize="0.75rem">
                    {report.fiidusuarioultimaactualizacion ?? "sin dato"}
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
                  {report.fcdescripcion}
                </Text>
              </Box>
            </Grow>
          ))}
      </Container>

      <Container
        padding="24px"
        display="none"
        displayBp1="flex"
        justify="start"
        flexDirection="column"
        overflow="auto"
      >
        {!loading && dataReport.length > 1 && (
          <Box
            flexDirection="column"
            height="100%"
            backgroundolor="#fff"
            radius="6px"
            boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            padding="0 30px"
            overflow="auto"
          >
            <Text
              padding="40px 30px"
              borderbottom="1px solid rgb(231, 232, 232)"
              fontSize="1.5rem"
              width="100%"
              fontWeight="600"
            >
              Reportes
            </Text>
            <TableReports dataRepors={dataReport} handleRouter={handleRouter}/>
          </Box>
        )}
      </Container>
    </>
  );
}
