// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import OutlinedInput from "@mui/material/OutlinedInput";
// import InputLabel from "@mui/material/InputLabel";
// import InputAdornment from "@mui/material/InputAdornment";
// import Grow from "@mui/material/Grow";
// import SearchIcon from "@mui/icons-material/Search";
// import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
// import IconButton from "@mui/material/IconButton";
// import EditIcon from "@mui/icons-material/Edit";}
// import AccountBoxIcon from "@mui/icons-material/AccountBox";

import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";

// import {
//   Container,
//   Box,
//   Text,
//   FormControlGeneral,
//   PaginiationGeneral,
//   LoadingPrimarySmall,
//   SeparatorSpan,
//   SwitchGeneral,
// } from "@/src/styles";
// import { TableUsers } from "@/src/Tables/Users";
import { DataUsersResponse, InfoResponseUpdateUser, User } from "./interfaces";
// import { ModalForm } from "@/src/Modal/UserForm/CreatUser";
// import { AlertDialog } from "@/src/Alert";
// import { TypeGroup, TypeRol } from "@/src/Modal/UserForm/interfaces";
import { getDataUsers, updateUserStatus } from "../services/api/users";
import { TableUsers } from "./Table/TableUsers";

// import { getDataGrupo } from "../services/api/group";
// import { getDataRol } from "../services/api/role";

export const ListUsers = async ({
  search,
  pageNumber,
}: {
  pageNumber: string;
  search: string;
}) => {
  const data = await getServerSession(authOptions);
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };

  const dataUsers: DataUsersResponse = await getDataUsers(
    data?.user.access_token as string,
    paramsToGetData
  );

  // const { data: session } = useSession();
  // const [loading, setLoading] = useState(true);
  // const [openModal, setOpenModal] = useState(false);
  // const [dataUsers, setDataUsers] = useState<DataUsersResponse | null>(null);
  // const [userToEdit, setUserToEdit] = useState<User | null>(null);
  // const [typeRolData, setTypeRolData] = useState<TypeRol[]>([]);
  // const [typeGruopData, setTypeGroupData] = useState<TypeGroup[]>([]);
  // const [paramsToGetData, setParamsToGetData] = useState({
  //   PageNumber: 1,
  //   RowsPerPage: 10,
  //   Search: "",
  // });

  // const [loadingAlert, setLoadingAlert] = useState(false);
  // const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
  //   useState<InfoResponseUpdateUser>({
  //     dataResponse: null,
  //     typeIcon: null,
  //     message: null,
  //     timeMessage: 0,
  //   });

  // const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
  //   setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  // };

  // const handleSwitch = async (
  //   event: React.ChangeEvent<HTMLInputElement>,
  //   idUser: number
  // ) => {
  //   const start = performance.now();
  //   setLoadingAlert(true);
  //   setInfoResponseUpdateUser({
  //     ...infoResponseUpdateUser,
  //     typeIcon: "loading",
  //     message: "Actualizando usuario",
  //   });
  //   const dataUser = {
  //     IDUserMod: idUser,
  //     Activo: event.target.checked ? 1 : 0,
  //   };

  //   const response = await updateUserStatus(
  //     session?.user.access_token as string,
  //     dataUser
  //   );
  //   if (response) {
  //     const responseDataUsers = await getDataUsers(
  //       session?.user.access_token as string,
  //       paramsToGetData
  //     );
  //     if (responseDataUsers) {
  //       setDataUsers(responseDataUsers);
  //     }
  //     const end = performance.now();
  //     setInfoResponseUpdateUser({
  //       ...infoResponseUpdateUser,
  //       message: event.target.checked
  //         ? "Usuario desactivado correctamente"
  //         : "Usuario activado correctamente",
  //       typeIcon: "success",
  //       timeMessage: end - start,
  //     });

  //     return;
  //   }
  //   const end = performance.now();
  //   setInfoResponseUpdateUser({
  //     ...infoResponseUpdateUser,
  //     message: "Hubo un error inténtelo de nuevo",
  //     typeIcon: "error",
  //     timeMessage: end - start,
  //   });
  // };

  // const getListGrop = async () => {
  //   const response = await getDataGrupo(session?.user.access_token as string);
  //   if (response) {
  //     setTypeGroupData(response);
  //   }
  // };

  // const getListRoles = async () => {
  //   const response = await getDataRol(session?.user.access_token as string);
  //   if (response) {
  //     setTypeRolData(response);
  //   }
  // };

  // const getListUsers = async () => {
  //   setLoading(true);
  //   const response = await getDataUsers(
  //     session?.user.access_token as string,
  //     paramsToGetData
  //   );
  //   if (response) {
  //     setDataUsers(response);
  //     setLoading(false);
  //   }
  //   setLoading(false);
  // };

  // useEffect(() => {
  //   if (session?.user.access_token) {
  //     getListUsers();
  //     getListGrop();
  //     getListRoles();
  //   }
  // }, [session?.user.access_token, paramsToGetData.PageNumber]);

  // const handleClose = (
  //   event: React.SyntheticEvent | Event,
  //   reason?: string
  // ) => {
  //   if (reason === "clickaway") {
  //     return;
  //   }
  //   setLoadingAlert(false);
  // };

  return (
    <>

    <TableUsers {...dataUsers} pageNumber={pageNumber} />
      {/* <Container
        justify="center"
        display="grid"
        gridRows="auto 1fr 60px"
        columns="1fr"
        // overflow="auto"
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
                    <IconButton onClick={() => getListUsers()}>
                      <SearchIcon />
                    </IconButton>
                  </Tooltip>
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
          padding="1.5rem"
          justifyitems="center"
        >
          {loading && <LoadingPrimarySmall />}

          {!loading &&
            dataUsers &&
            dataUsers.NumRegistros > 0 &&
            dataUsers?.Users.map((user, index) => (
              <Grow
                key={user.FIIDUSUARIO}
                in={true}
                style={{ transformOrigin: "0 0 0" }}
                {...{ timeout: index * 400 }}
              >
                <Box
                  backgroundcolor="#fff"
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

                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => {
                        setOpenModal(true);
                        setUserToEdit(user);
                      }}
                    >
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
                      onChange={(e) => handleSwitch(e, user.FIIDUSUARIO)}
                    />
                  </Box>
                </Box>
              </Grow>
            ))}
        </Container>

        {dataUsers && dataUsers?.NumRegistros > 0 && (
          <PaginiationGeneral
            sx={{
              order: 2,
              display: { xs: "flex", md: "none" },
            }}
            count={dataUsers.TotalPages}
            onChange={handleChange}
            page={paramsToGetData.PageNumber}
          />
        )}

        <Container
          padding="1.5rem 1.5rem 0 1.5rem"
          width="98%"
          height="100%"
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
          {!loading && !dataUsers && (
            <Text>Hubo un error. Inténtelo de nuevo.</Text>
          )}

          {!loading && dataUsers && dataUsers.NumRegistros < 1 && (
            <Text>Sin resultados</Text>
          )}
          {!loading && dataUsers && dataUsers.NumRegistros > 0 && (
            <TableUsers
              dataUsers={dataUsers?.Users}
              setOpenModal={setOpenModal}
              setUserToEdit={setUserToEdit}
              updateUserStatus={handleSwitch}
              disabledSwitch={loadingAlert}
            />
          )}

          {dataUsers && dataUsers?.NumRegistros > 0 && (
            <PaginiationGeneral
              sx={{
                order: 2,
              }}
              count={dataUsers.TotalPages}
              onChange={handleChange}
              page={paramsToGetData.PageNumber}
            />
          )}
        </Container>
      </Container> */}
      {/* <Tooltip title="Agregar un nuevo usuario" placement="top" arrow>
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
      </Tooltip> */}
      {/* <ModalForm
        openModal={openModal}
        setOpenModal={setOpenModal}
        setInfoResponseUpdateUser={setInfoResponseUpdateUser}
        getDataUsers={getListUsers}
        setUserToEdit={setUserToEdit}
        userToEdit={userToEdit}
        typeRolData={typeRolData}
        typeGruopData={typeGruopData}
        setLoadingAlert={setLoadingAlert}
        infoResponseUpdateUser={infoResponseUpdateUser}
        disabledButton={loadingAlert}
      /> */}

      {/* <AlertDialog
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        open={loadingAlert}
        timeMessage={infoResponseUpdateUser.timeMessage}
      /> */}
    </>
  );
};
