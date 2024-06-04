import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";

import PortraitIcon from "@mui/icons-material/Portrait";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FormHelperText from "@mui/material/FormHelperText";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

import { ModalUploadUserProps } from "../../interfaces";
import {
  Box,
  ButtonPrimary,
  ButtonSeconady,
  Form,
  FormControlGeneral,
  LoadingPrimarySmall,
  Text,
} from "@/src/styles";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { DataFormCreatUser, DataFormUpdateUser } from "../interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { creatUserSchema } from "../validationsYup";
import axios from "axios";
import { useSession } from "next-auth/react";
import { User } from "@/app/dashboard/users/interfaces";

export const ModalUpdateUser = ({
  openModal,
  setOpenModal,
  setShowSucess,
  getDataUsers,
}: ModalUploadUserProps) => {

  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    control,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm<DataFormCreatUser>({ resolver: yupResolver(creatUserSchema) });

  const typeRol = [
    { id: "1", Title: "1" },
    { id: "2", Title: "2" },
    { id: "3", Title: "3" },
    { id: "4", Title: "4" },
  ];

 const saveDataToEdit = (dataUser: User) => {
    setValue("Nombre", dataUser.FCNOMBREUSUARIO);
    setValue("Usuario", dataUser.FCUSUARIO);
    setValue("Rol", dataUser.FIIDROL.toString());
    setValue("Grupo", dataUser.FIIDGRUPO.toString());
  };

  const onSubmit: SubmitHandler<DataFormUpdateUser> = async (data) => {
    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/UpdateUser`,
        data,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${session?.user.access_token}`,
          },
        }
      );
      setLoading(false);
      setShowSucess(true);
      setOpenModal(false);
      if (session?.user.access_token) getDataUsers(session.user.access_token);
      reset();
    } catch (error) {
      setLoading(false);
    }
  };

  return (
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
        backgroundolor="#fff"
        radius="1.5rem"
        padding="1.5rem"
        maxwidth="600px"
        justify="space-between"
        maxheight="600px"
        flexwrap="wrap"
        onSubmit={handleSubmit(onSubmit)}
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

        <FormControlGeneral
          variant="outlined"
          fullWidth
          error={errors.Nombre?.message ? true : false}
        >
          <InputLabel htmlFor="outlined-adornment-name">Nombres</InputLabel>
          <OutlinedInput
            id="outlined-adornment-name"
            type="text"
            {...register("Nombre")}
            endAdornment={
              <InputAdornment position="end">
                <PortraitIcon />
              </InputAdornment>
            }
            label="Nombres"
          />
          {errors.Nombre?.message && (
            <FormHelperText id="component-error-text">
              {errors.Nombre.message}
            </FormHelperText>
          )}
        </FormControlGeneral>

        <FormControlGeneral
          variant="outlined"
          fullWidth
          error={errors.Usuario?.message ? true : false}
        >
          <InputLabel htmlFor="outlined-adornment-user">Usuario</InputLabel>
          <OutlinedInput
            id="outlined-adornment-user"
            type="text"
            {...register("Usuario")}
            endAdornment={
              <InputAdornment position="end">
                <AccountCircleIcon />
              </InputAdornment>
            }
            label="Usuario"
          />
          {errors.Usuario?.message && (
            <FormHelperText id="component-error-text">
              {errors.Usuario.message}
            </FormHelperText>
          )}
        </FormControlGeneral>

        <Controller
          control={control}
          name="Rol"
          render={({ field }) => (
            <FormControlGeneral
              sx={{ width: "48%" }}
              error={errors.Rol?.message ? true : false}
            >
              <InputLabel id="demo-simple-select-error-label">
                Seleccione el rol
              </InputLabel>
              <Select
                labelId="demo-simple-select-error-label"
                id="demo-simple-select-error"
                label="Seleccione el rol"
                value={field.value}
                onChange={(e) => {
                  field.onChange(e.target.value);
                }}
                onBlur={field.onBlur}
                name={field.name}
              >
                {typeRol.map((rol) => (
                  <MenuItem value={rol.id} key={rol.id}>
                    {rol.Title}
                  </MenuItem>
                ))}
              </Select>
              {errors.Rol?.message && (
                <FormHelperText>{errors.Rol?.message}</FormHelperText>
              )}
            </FormControlGeneral>
          )}
        />

        <Controller
          control={control}
          name="Grupo"
          render={({ field }) => (
            <FormControlGeneral
              fullWidth
              sx={{ width: "48%" }}
              error={errors.Grupo?.message ? true : false}
            >
              <InputLabel id="demo-simple-select-error-label">
                Seleccione el grupo
              </InputLabel>
              <Select
                labelId="demo-simple-select-error-label"
                id="demo-simple-select-error"
                label="Seleccione el grupo"
                value={field.value}
                onChange={(e) => {
                  field.onChange(e.target.value);
                }}
                onBlur={field.onBlur}
                name={field.name}
              >
                {typeRol.map((rol) => (
                  <MenuItem value={rol.id} key={rol.id}>
                    {rol.Title}
                  </MenuItem>
                ))}
              </Select>
              {errors.Grupo?.message && (
                <FormHelperText>{errors.Grupo.message}</FormHelperText>
              )}
            </FormControlGeneral>
          )}
        />

        <Box height="auto" width="100%" gap="1rem">
          <ButtonSeconady
            variant="outlined"
            onClick={() => setOpenModal(false)}
          >
            Cancelar
          </ButtonSeconady>
          <ButtonPrimary variant="contained" type="submit" disabled={loading}>
            {loading ? <LoadingPrimarySmall /> : "Guardar cambios"}
          </ButtonPrimary>
        </Box>
      </Form>
    </Modal>
  );
};
