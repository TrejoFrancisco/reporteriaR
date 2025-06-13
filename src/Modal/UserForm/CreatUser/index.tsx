import React, { useEffect, useState } from "react";
import Modal from "@mui/material/Modal";
import PortraitIcon from "@mui/icons-material/Portrait";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FormControlLabel from "@mui/material/FormControlLabel";

import { ModalFormProps } from "../../interfaces";
import { Box, Form, Text, CheckboxGeneral } from "@/src/styles";

import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { DataFormCreatUser } from "../interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { creatUserSchema } from "../validationsYup";
import { encriptedString } from "@/src/utils/encripted";
import { useSession } from "next-auth/react";
import { InputText } from "@/src/Input/Text/InputText";
import { InputSelect } from "@/src/Input/Select/InputSelect";
import { InputPassword } from "@/src/Input/Password/InputPassword";
import { createUser, updateDataUser } from "@/src/services/api/users";
import { User } from "@/src/Users/interfaces";

export const ModalForm = ({
  openModal,
  setOpenModal,
  getDataUsers,
  setUserToEdit,
  userToEdit,
  typeRolData,
  typeGruopData,
  setInfoResponseUpdateUser,
  setLoadingAlert,
  infoResponseUpdateUser,
  disabledButton,
}: ModalFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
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
  const { data: session } = useSession();

  const onSubmitCreateUser = async (data: DataFormCreatUser) => {
    setLoadingAlert(true);
    const encriptedPassword = encriptedString(data?.Password as string);
    const updateData = {
      ...data,
      Password: encriptedPassword,
      ConfirmPassword: encriptedPassword,
    };
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Creando un nuevo ususario",
    });

    const response = await createUser(updateData, session?.user.access_token as string);
    if (response) {
      setOpenModal(false);
      getDataUsers();
      reset();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        typeIcon: "success",
        message: "Usuario creado correctamente",
      });
      return;
    }
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "error",
      message: "Hubo un error. Inténtelo de nuevo",
    });
  };

  const onSubmitUpdateUser = async (data: DataFormCreatUser) => {
    setLoadingAlert(true);
    const encriptedPassword = encriptedString(data?.Password as string);
    const updateData = {
      ...data,
      Password: encriptedPassword,
      ConfirmPassword: encriptedPassword,
    };
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Actualizando usuario",
    });
    const response = await updateDataUser(updateData, session?.user.access_token as string);

    if (response) {
      setOpenModal(false);
      reset();
      getDataUsers();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        typeIcon: "success",
        message: "Usuario actualizado correctamente",
      });
      setUserToEdit(null);
      return;
    }
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "error",
      message: "Hubo un error. Inténtelo de nuevo",
    });
  };

  const onSubmitUser: SubmitHandler<DataFormCreatUser> = (data) => {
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

  useEffect(() => {
    if (userToEdit) saveDataToForm(userToEdit);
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
              disabled={disabledButton}
            />

            <ButtonPrimary
              type="submit"
              disabled={disabledButton}
              text={"Guardar usuario"}
              width="150px"
            />
          </Box>
        </Form>
      </Modal>
    </>
  );
};
