import { useCallback, useEffect, useRef, useState } from "react";
import PortraitIcon from "@mui/icons-material/Portrait";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Modal from "@mui/material/Modal";
import {
  DataFormCreatUser,
  InfoResponseUser,
  ModalFormProps,
  TypeGroup,
  TypeRol,
  User,
} from "../interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";

import { Box, CheckboxGeneral, Form, Text } from "@/src/styles";
import { InputText } from "@/src/Input/Text/InputText";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { InputSelect } from "@/src/Input/Select/InputSelect";
import { FormControlLabel } from "@mui/material";
import { InputPassword } from "@/src/Input/Password/InputPassword";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { yupResolver } from "@hookform/resolvers/yup";
import { creatUserSchema } from "./schema";
import { encriptedString } from "@/src/utils/encripted";
import { createUser, updateDataUser } from "@/src/services/api/users";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";
import { getDataGrupo } from "@/src/services/api/group";
import { getDataRol } from "@/src/services/api/role";
import { StateAlert } from "@/src/interfaces";
import { useSession } from "next-auth/react";

export const ModalAddUser = ({
  openModal,
  setOpenModal,
  setUserToEdit,
  userToEdit,
}: ModalFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [typeRolData, setTypeRolData] = useState<TypeRol[]>([]);
  const [typeGruopData, setTypeGroupData] = useState<TypeGroup[]>([]);
  const [pendingResponse, setPendingResponse] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const router = useRouter();
  const initialStateAlert = useRef({
    typeIcon: null,
    message: null,
    open: false,
  });
  const { data: session } = useSession();

  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<StateAlert>({
      typeIcon: null,
      message: null,
      open: false,
    });

  const {
    handleSubmit,
    control,
    register,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DataFormCreatUser>({
    resolver: yupResolver(creatUserSchema),
    defaultValues: {
      isChangePassword: true,
    },
  });

  const getListGrop = useCallback(async () => {
    const response = await getDataGrupo(session?.user.access_token as string);
    if (response) {
      setTypeGroupData(response);
    }
  }, []);

  const getListRoles = useCallback(async () => {
    const response = await getDataRol(session?.user.access_token as string);
    if (response) {
      setTypeRolData(response);
    }
  }, []);

  const onSubmitUpdateUser = async (data: DataFormCreatUser) => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Actualizando usuario",
    });
    const encriptedPassword = encriptedString(data?.Password as string);
    const updateData = {
      ...data,
      Password: encriptedPassword,
      ConfirmPassword: encriptedPassword,
    };

    const response = await updateDataUser(updateData, session?.user.access_token as string);

    if (response) {
      setOpenModal(false);
      reset();
      router.refresh();
      setInfoResponseUpdateUser({
        open: true,
        typeIcon: "success",
        message: "Usuario actualizado correctamente",
      });
      setPendingResponse(false);
      setUserToEdit(null);
      return;
    }

    setPendingResponse(false);
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "error",
      message: "Hubo un error. Inténtelo de nuevo",
    });
  };

  const onSubmitCreateUser = async (data: DataFormCreatUser) => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Creando un nuevo ususario",
    });
    const encriptedPassword = encriptedString(data?.Password as string);
    const updateData = {
      ...data,
      Password: encriptedPassword,
      ConfirmPassword: encriptedPassword,
    };

    const response = await createUser(updateData, session?.user.access_token as string);
    if (response) {
      setOpenModal(false);
      router.refresh();
      reset();
      setInfoResponseUpdateUser({
        open: true,
        typeIcon: "success",
        message: "Usuario creado correctamente",
      });
      setPendingResponse(false);
      return;
    }
    setPendingResponse(false);
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "error",
      message: "Hubo un error. Inténtelo de nuevo",
    });
  };

  const onSubmitUser: SubmitHandler<DataFormCreatUser> = (data) => {
    setPendingResponse(true);
    if (data.IDUserMod) {
      onSubmitUpdateUser(data);
      return;
    }
    onSubmitCreateUser(data);
  };

  const saveDataToForm = (user: User) => {
    setValue("Nombre", user.FCNOMBREUSUARIO);
    setValue("Usuario", user.FCUSUARIO);
    setValue("Grupo", user.FIIDGRUPO);
    setValue("Rol", user.FIIDROL);
    setValue("IDUserMod", user.FIIDUSUARIO);
    setValue("isChangePassword", false);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setInfoResponseUpdateUser(initialStateAlert.current);
  };

  useEffect(() => {
    getListGrop();
    getListRoles();
  }, []);

  useEffect(() => {
    if (userToEdit) {
      saveDataToForm(userToEdit);
    }
  }, [userToEdit]);

  return (
    <>
      <Modal
        open={openModal}
        style={{
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        }}
      >
        <Form
          width="100%"
          height="80%"
          backgroundcolor="#fff"
          radius="1.5rem"
          padding="1.5rem"
          maxwidth="600px"
          justify="space-between"
          maxheight="600px"
          flexwrap="wrap"
          display="flex"
          alignitems="center"
          onSubmit={handleSubmit(onSubmitUser)}
        >
          <Text
            fontWeight="600"
            fontSize="1.5rem"
            height="60px"
            width="100%"
            textAlign="start"
            color="rgb(91, 160, 195)"
          >
            Agrega un nuevo usuario
          </Text>
          <InputText
            label="Nombres"
            id="outlined-adornment-name"
            errorMessage={errors.Nombre?.message}
            icon={<PortraitIcon />}
            {...register("Nombre")}
          />

          {!userToEdit && (
            <InputText
              label="Usuario"
              id="outlined-adornment-username"
              errorMessage={errors.Usuario?.message}
              icon={<AccountCircleIcon />}
              {...register("Usuario")}
            />
          )}
          <Controller
            control={control}
            name="Rol"
            render={({ field }) => (
              <InputSelect
                width="45%"
                label="Seleccione el rol"
                errorMessage={errors.Rol?.message}
                {...field}
                options={typeRolData.map((rol) => ({
                  value: rol.FIIDROL,
                  label: rol.FCNOMBREROL,
                }))}
              />
            )}
          />

          <Controller
            control={control}
            name="Grupo"
            render={({ field }) => (
              <InputSelect
                width="45%"
                label="Seleccione el grupo"
                {...field}
                errorMessage={errors.Grupo?.message}
                options={typeGruopData.map((group) => ({
                  value: group.FIIDGRUPO,
                  label: group.FCNOMBREGRUPO,
                }))}
              />
            )}
          />

          {userToEdit && (
            <Box
              height="auto"
              justify="end"
              display="flex"
              alignitems="center"
              width="100%"
            >
              <FormControlLabel
                control={<CheckboxGeneral {...register("isChangePassword")} />}
                label="¿Cambiar contraseña?"
                labelPlacement="end"
              />
            </Box>
          )}

          <InputPassword
            label="Contraseña"
            toggleShowPassword={handleClickShowPassword}
            showPassword={showPassword}
            errorMessage={errors.Password?.message}
            {...register("Password")}
            disabled={!watch("isChangePassword") && (userToEdit ? true : false)}
            id="outlined-adornment-password"
          />

          <InputPassword
            label="Confirmar contraseña"
            error={errors.ConfirmPassword ? true : false}
            disabled={!watch("isChangePassword") && (userToEdit ? true : false)}
            {...register("ConfirmPassword")}
            showPassword={showPassword}
            id="outlined-adornment-confirmpassword"
          />

          <Box
            height="auto"
            width="100%"
            gap="1rem"
            display="flex"
            justify="center"
            alignitems="center"
          >
            <ButtonSecondary
              onClick={() => {
                setOpenModal(false);
                reset();
                setUserToEdit(null);
              }}
              text="Cancelar"
              disabled={pendingResponse}
            />

            <ButtonPrimary
              type="submit"
              disabled={pendingResponse}
              text={"Guardar usuario"}
              width="150px"
            />
          </Box>
        </Form>
      </Modal>

      <AlertDialog
        open={infoResponseUpdateUser.open}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
      />
    </>
  );
};
