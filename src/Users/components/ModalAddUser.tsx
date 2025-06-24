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
import { StateAlert } from "@/src/interfaces";
import { useSession } from "next-auth/react";

export const ModalAddUser = ({
  openModal,
  setOpenModal,
  setUserToEdit,
  userToEdit,
  dataGroup,
  dataRol
}: ModalFormProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const [pendingResponse, setPendingResponse] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const router = useRouter();
  const initialStateAlert = useRef({
    typeIcon: null,
    message: null,
    open: false,
  });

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
      isChangePassword: false,
      Rol:'',
      Grupo:''
    },
  });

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

    const response = await updateDataUser(
      updateData,
    );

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

    const response = await createUser(
      updateData,
    );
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
    if (userToEdit) {
      saveDataToForm(userToEdit);
    }
  }, []);

  return (
    <>
      <Modal
        open={true}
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

          <div className="flex flex-col gap-2 w-full">
            <label className="w-full text-sm">{"Nombres"}</label>
            <InputText
              label="Nombres"
              id="outlined-adornment-name"
              errorMessage={errors.Nombre?.message}
              icon={<PortraitIcon />}
              {...register("Nombre")}
            />
          </div>

          {!userToEdit && (
            <div className="flex flex-col gap-2 w-full">
              <label className="w-full text-sm">{"Usuario"}</label>
              <InputText
                label="Usuario"
                id="outlined-adornment-username"
                errorMessage={errors.Usuario?.message}
                icon={<AccountCircleIcon />}
                {...register("Usuario")}
              />
            </div>
          )}

          <div className="flex flex-col gap-2 w-3/6">
            <label className="w-full text-sm">{"Rol"}</label>
            <Controller
              control={control}
              name="Rol"
              render={({ field }) => (
                <InputSelect
                  label="Seleccione el rol"
                  errorMessage={errors.Rol?.message}
                  {...field}
                  options={dataRol.map((rol) => ({
                    value: rol.FIIDROL,
                    label: rol.FCNOMBREROL,
                  }))}
                />
              )}
            />
          </div>

          <div className="flex flex-col gap-2 w-3/6">
            <label className="w-full text-sm">{"Grupo"}</label>
            <Controller
              control={control}
              name="Grupo"
              render={({ field }) => (
                <InputSelect
                  label="Seleccione el grupo"
                  {...field}
                  errorMessage={errors.Grupo?.message}
                  options={dataGroup.map((group) => ({
                    value: group.FIIDGRUPO,
                    label: group.FCNOMBREGRUPO,
                  }))}
                />
              )}
            />
          </div>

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
          <div className="flex flex-col gap-2 w-full">
            <label className="w-full text-sm">{"Contraseña"}</label>

            <InputPassword
              label="Contraseña"
              toggleShowPassword={handleClickShowPassword}
              showPassword={showPassword}
              errorMessage={errors.Password?.message}
              {...register("Password")}
              disabled={
                !watch("isChangePassword") && (userToEdit ? true : false)
              }
              id="outlined-adornment-password"
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="w-full text-sm">{"Confirmar contraseña"}</label>
            <InputPassword
              label="Confirmar contraseña"
              error={errors.ConfirmPassword ? true : false}
              disabled={
                !watch("isChangePassword") && (userToEdit ? true : false)
              }
              {...register("ConfirmPassword")}
              showPassword={showPassword}
              id="outlined-adornment-confirmpassword"
            />
          </div>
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
