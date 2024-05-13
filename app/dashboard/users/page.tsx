"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import Grow from "@mui/material/Grow";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Tooltip from "@mui/material/Tooltip";

import {
  Container,
  Box,
  Text,
  FormControlGeneral,
  PaginiationGeneral,
  SwitchGeneral,
} from "@/src/styles";
import { TableReports } from "@/src/Tables/Reports";
import { TableUsers } from "@/src/Tables/Users";
import { User } from "./interfaces";
import { ModalForm } from "@/src/Modal/UserForm";

export default function Users() {
  const router = useRouter();
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [dataUsers, setDataUsers] = useState<User[]>([
    {
      FIIDUSUARIO: 1,
      FDFECHACREACION: "24/03/2024",
      FCNOMBREUSUARIO: "Gerente",
      FCUSUARIO: "gerente1",
      FCCONTRASENIA: "fsdfdsfdsfdsfds",
      FIIDROL: 1,
      FIIDGRUPO: 1,
      FIACIVO: 1,
    },
    {
      FIIDUSUARIO: 2,
      FDFECHACREACION: "23/02/2021",
      FCNOMBREUSUARIO: "Gerente",
      FCUSUARIO: "gerente2",
      FCCONTRASENIA: "sdberj",
      FIIDROL: 1,
      FIIDGRUPO: 1,
      FIACIVO: 1,
    },
  ]);

  // const getDataResport = async (token: string) => {
  //   setLoading(true);
  //   try {
  //     const response = await axios.get(
  //       `${process.env.NEXT_PUBLIC_WEB_SERVICES}getReportes`,
  //       {
  //         headers: {
  //           "Content-Type": "application/x-www-form-urlencoded",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );
  //     setDataUsers(response.data.resultado);
  //     setLoading(false);
  //   } catch (error) {
  //     setLoading(false);
  //     return null;
  //   }
  // };
  const handleRouter = (reportName: string, id: string) => {
    router.push(`/dashboard/reportes/${reportName}/${id}`);
  };

  // useEffect(() => {
  //   if (session?.user.access_token) getDataResport(session.user.access_token);
  // }, [session?.user.access_token]);

  return (
    <>
      <Container
        justify="center"
        display="grid"
        gridRows="auto 1fr"
        columns="1fr"
        overflow="auto"
        placeitems="center"
        position="relative"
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
          <CatchingPokemonIcon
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
              Usuarios
            </Text>

            <Text fontSize="1rem" textAlign="start" color="rgb(114, 117, 120)">
              Se muestran todos los usuarios
            </Text>
          </Box>

          <FormControlGeneral variant="outlined" style={{ width: "100%" }}>
            <InputLabel htmlFor="outlined-adornment-text">
              Buscar usuarios
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-text"
              type="search"
              endAdornment={
                <InputAdornment position="end">
                  <SearchIcon />
                </InputAdornment>
              }
              label="Buscar usuarios"
            />
          </FormControlGeneral>
        </Box>
        {/* <Container
          display="grid"
          columns="repeat(auto-fit, minmax(230px, 320px))"
          gap="16px"
          gridautorows="min-content"
          displayBp1="none"
          placeitems="center"
          overflow="auto"
          padding="1.5rem"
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
                  onClick={() =>
                    handleRouter(report.fcnombrereporte, report.fiidreporte)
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
          {dataReport.length > 0 && <PaginiationGeneral count={10} />}
        </Container> */}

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
          gridRows="1fr 80px"
          columns="1fr"
          justifyitems="center"
        >
          {!loading && dataUsers.length > 0 && (
            <TableUsers dataUsers={dataUsers} setOpenModal={setOpenModal}/>
          )}

          {/* {!loading && dataReport.length > 0 && (
            <PaginiationGeneral count={10} />
          )} */}
        </Container>
      </Container>
      <Tooltip title="Agregar un nuevo usuario" placement="top" arrow>
        <Fab
          onClick={() => setOpenModal(true)}
          color="primary"
          aria-label="add"
          sx={{
            zIndex:2,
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
      <ModalForm openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
}
