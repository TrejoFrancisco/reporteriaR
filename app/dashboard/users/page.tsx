"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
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
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import AccountBoxIcon from "@mui/icons-material/AccountBox";

import {
  Container,
  Box,
  Text,
  FormControlGeneral,
  PaginiationGeneral,
  LoadingPrimarySmall,
  SeparatorSpan,
  SwitchGeneral,
} from "@/src/styles";
import { TableUsers } from "@/src/Tables/Users";
import { DataUsersResponse, User } from "./interfaces";
import { ModalForm } from "@/src/Modal/UserForm/CreatUser";
import { Alert } from "@/src/Alert";
import { TypeGroup, TypeRol } from "@/src/Modal/UserForm/interfaces";

export default function Users() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [showSuccess, setShowSucess] = useState<{
    success: boolean;
    message: null | string;
  }>({ success: false, message: null });
  const [dataUsers, setDataUsers] = useState<DataUsersResponse | null>(null);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [typeRolData, setTypeRolData] = useState<TypeRol[]>([]);
  const [typeGruopData, setTypeGroupData] = useState<TypeGroup[]>([]);
  const [dataPaginator, setDataPaginator] = useState({
    PageNumber: 1,
    RowsPerPage: 10,
  });

  const getDataUsers = async (token: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/GetUsers`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
          params: dataPaginator,
        }
      );
      setDataUsers(response.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
  };

  const getDataRol = async (token: string) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/GetRoles`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTypeRolData(response.data.data.Roles);
    } catch (error) {}
  };

  const getDataGrupo = async (token: string) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/GetGrupos`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTypeGroupData(response.data.data.Grupos);
    } catch (error) {}
  };

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setDataPaginator({ ...dataPaginator, PageNumber: value });
  };

  const updateUserStatus = async (
    event: React.ChangeEvent<HTMLInputElement>,
    idUser: number
  ) => {
    const dataUser = {
      IDUserMod: idUser,
      Activo: event.target.checked ? 1 : 0,
    };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/UpdateUser`,
        dataUser,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.user.access_token}`,
          },
        }
      );

      setShowSucess({
        success: true,
        message: "Usuario actualizado correctamente",
      });
      if (session?.user.access_token) getDataUsers(session.user.access_token);
    } catch (error) {}
  };

  useEffect(() => {
    if (session?.user.access_token) {
      getDataUsers(session.user.access_token);
      getDataRol(session.user.access_token);
      getDataGrupo(session.user.access_token);
    }
  }, [dataPaginator, session?.user.access_token]);

  const hiddenSuccessMessage = (showMessage: boolean) => {
    setShowSucess({ success: showMessage, message: null });
  };
  return (
    <>
      <Container
        justify="center"
        display="grid"
        gridRows="auto 1fr 60px"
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
        <Container
          display="grid"
          columns="repeat(auto-fit, minmax(230px, 320px))"
          gap="16px"
          gridautorows="min-content"
          displayBp1="none"
          placeitems="center"
          overflow="auto"
          padding="1.5rem"
          justifyitems="center"
        >
          {!loading &&
            dataUsers &&
            dataUsers?.Users.map((user, index) => (
              <Grow
                key={user.FIIDUSUARIO}
                in={true}
                style={{ transformOrigin: "0 0 0" }}
                {...{ timeout: index * 400 }}
              >
                <Box
                  backgroundolor="#fff"
                  width="100%"
                  height="100%"
                  radius="6px"
                  boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
                  bordertop="3px solid #5BA0C3"
                  flexDirection="column"
                  gap="10px"
                >
                  <Box
                    height="auto"
                    flexwrap="wrap"
                    justify="space-between"
                    padding="20px 20px 0 20px"
                  >
                    <Text
                      fontSize="0.75rem"
                      backgroundcolor="rgba(241, 57, 59, 0.08)"
                      color="rgb(216, 51, 53)"
                      height="38px"
                      borderradius="4px"
                      padding="0 16px"
                      display="flex"
                      aligntems="center"
                    >
                      {user.FCNOMBREROL}
                    </Text>

                    <IconButton aria-label="toggle password visibility">
                      <EditIcon />
                    </IconButton>
                  </Box>
                  <Box
                    height="auto"
                    flexwrap="wrap"
                    justify="space-between"
                    padding="0 20px"
                  >
                    <AccountBoxIcon sx={{ fontSize: 55, color: "#b5b5b5" }} />
                  </Box>

                  <Box height="auto" justify="start" gap="8px" padding="0 20px">
                    <Text color="#5BA0C3" fontWeight="600" fontSize="0.875rem">
                      {user.FCNOMBREUSUARIO}
                    </Text>
                    <Text color="#b5b5b5" fontSize="0.875rem">
                      ({user.FCUSUARIO})
                    </Text>
                  </Box>
                  <Text
                    fontSize="0.875rem"
                    width="100%"
                    justify="start"
                    padding="0 20px"
                  >
                    {user.FCNOMBREGRUPO}
                  </Text>
                  <Box
                    height="auto"
                    flexDirection="column"
                    alignitems="start"
                    gap="4px"
                    padding="0 20px"
                  >
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Fecha de creación:
                    </Text>
                    <Text fontSize="0.875rem">
                      {user.FDFECHACREACION ?? "sin dato"}
                    </Text>
                  </Box>

                  <Box
                    height="auto"
                    flexDirection="column"
                    alignitems="start"
                    gap="4px"
                    padding="0 20px"
                  >
                    <Text fontSize="0.75rem" color="#b5b5b5">
                      Fecha de ultima actualización:
                    </Text>
                    <Text fontSize="0.875rem">
                      {user.FECHAACTUALIZACION ?? "sin dato"}
                    </Text>
                  </Box>
                  <SeparatorSpan
                    width="100%"
                    borderTop="1px solid rgb(231, 232, 232)"
                    marginTop="8px"
                  />

                  <Box
                    height="auto"
                    justify="space-between"
                    padding="0 20px 10px 20px"
                  >
                    <Text color="#5BA0C3" fontWeight="600" fontSize="0.875rem">
                      {user.FIIDUSUARIO}
                    </Text>
                    <SwitchGeneral
                      checked={user.FIACTIVO === 1}
                      value={user.FIACTIVO}
                      onChange={(e) => updateUserStatus(e, user.FIIDUSUARIO)}
                    />
                  </Box>
                </Box>
              </Grow>
            ))}
        </Container>

        <Container
          padding="1.5rem 1.5rem 0 1.5rem"
          width="98%"
          height="100%"
          display="none"
          displayBp1="grid"
          justify="start"
          flexDirection="column"
          boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
          backgroundolor="#fff"
          radius="6px"
          columns="1fr"
          justifyitems="center"
        >
          {loading && !dataUsers && <LoadingPrimarySmall />}
          {dataUsers && dataUsers?.Users.length > 0 && (
            <TableUsers
              dataUsers={dataUsers?.Users}
              setOpenModal={setOpenModal}
              setUserToEdit={setUserToEdit}
              updateUserStatus={updateUserStatus}
            />
          )}
        </Container>
        {dataUsers && dataUsers?.NumRegistros > 0 && (
          <PaginiationGeneral
            count={dataUsers.TotalPages}
            onChange={handleChange}
          />
        )}
      </Container>
      <Tooltip title="Agregar un nuevo usuario" placement="top" arrow>
        <Fab
          onClick={() => setOpenModal(true)}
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
      <ModalForm
        openModal={openModal}
        setOpenModal={setOpenModal}
        setShowSucess={setShowSucess}
        getDataUsers={getDataUsers}
        setUserToEdit={setUserToEdit}
        userToEdit={userToEdit}
        typeRolData={typeRolData}
        typeGruopData={typeGruopData}
      />

      {showSuccess.success && (
        <Alert
          top="10%"
          justifyself="center"
          text={showSuccess.message as string}
          type="success"
          handleClose={hiddenSuccessMessage}
        />
      )}
    </>
  );
}
