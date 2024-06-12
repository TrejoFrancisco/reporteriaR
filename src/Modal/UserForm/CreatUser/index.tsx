import React, { useEffect, useState } from "react";
import Modal from "@mui/material/Modal";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PortraitIcon from "@mui/icons-material/Portrait";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FormHelperText from "@mui/material/FormHelperText";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControlLabel from "@mui/material/FormControlLabel";

import { ModalFormProps } from "../../interfaces";
import {
  Box,
  Form,
  FormControlGeneral,
  LoadingPrimarySmall,
  Text,
  CheckboxGeneral,
} from "@/src/styles";

import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { DataFormCreatUser } from "../interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { creatUserSchema } from "../validationsYup";
import { encriptedString } from "@/src/utils/encripted";
import axios from "axios";
import { useSession } from "next-auth/react";
import { User } from "@/app/dashboard/users/interfaces";
import { InputText } from "@/src/Input/Text/InputText";
import { InputSelect } from "@/src/Input/Select/InputSelect";
import { InputPassword } from "@/src/Input/Password/InputPassword";

export const ModalForm = ({
  openModal,
  setOpenModal,
  setShowSucess,
  getDataUsers,
  setUserToEdit,
  userToEdit,
  typeRolData,
  typeGruopData,
}: ModalFormProps) => {
  const { data: session } = useSession();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const createUser = async (data: DataFormCreatUser) => {
    const encriptedPassword = encriptedString(data?.Password as string);
    const updateData = {
      ...data,
      Password: encriptedPassword,
      ConfirmPassword: encriptedPassword,
    };
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/InsertUser`,
        updateData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${session?.user.access_token}`,
          },
        }
      );
      setLoading(false);
      setShowSucess({ success: true, message: "Usuario creado correctamente" });
      setOpenModal(false);
      if (session?.user.access_token) getDataUsers(session.user.access_token);
      reset();
    } catch (error) {
      setLoading(false);
    }
  };

  const updateUser = async (data: DataFormCreatUser) => {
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
      setShowSucess({
        success: true,
        message: "Usuario actualizado correctamente",
      });
      setOpenModal(false);
      reset();
      if (session?.user.access_token) getDataUsers(session.user.access_token);
      reset();
    } catch (error) {
      setLoading(false);
    }
  };

  const onSubmitCreatUser: SubmitHandler<DataFormCreatUser> = (data) => {
    setLoading(true);
    if (data.IDUserMod) {
      updateUser(data);
      return;
    }
    createUser(data);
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
          backgroundolor="#fff"
          radius="1.5rem"
          padding="1.5rem"
          maxwidth="600px"
          justify="space-between"
          maxheight="600px"
          flexwrap="wrap"
          onSubmit={handleSubmit(onSubmitCreatUser)}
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
            errorMessage={errors.Nombre?.message}
            icon={<PortraitIcon />}
            {...register("Nombre")}
          />

          {!userToEdit && (
            <InputText
              label="Usuario"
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
                label="Seleccione el grupo"
                {...field}
                errorMessage={errors.Grupo?.message}
                options={typeGruopData.map((group) => ({
                  value: group.FIIDGRUPO,
                  label: group.FCNOMBREGRUPO,
                }))}
              />
              // <FormControlGeneral
              //   fullWidth
              //   sx={{ width: "48%" }}
              //   error={errors.Grupo?.message ? true : false}
              // >
              //   <InputLabel id="demo-simple-select-error-label">
              //     Seleccione el grupo
              //   </InputLabel>
              //   <Select
              //     labelId="demo-simple-select-error-label"
              //     id="demo-simple-select-error"
              //     label="Seleccione el grupo"
              //     {...field}
              //   >
              //     {typeGruopData.map((group) => (
              //       <MenuItem value={group.FIIDGRUPO} key={group.FIIDGRUPO}>
              //         {group.FCNOMBREGRUPO}
              //       </MenuItem>
              //     ))}
              //   </Select>
              //   {errors.Grupo?.message && (
              //     <FormHelperText>{errors.Grupo.message}</FormHelperText>
              //   )}
              // </FormControlGeneral>
            )}
          />

          {userToEdit && (
            <Box height="auto" justify="end">
              <FormControlLabel
                value="end"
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
          />

          {/* <FormControlGeneral
            variant="outlined"
            fullWidth
            error={errors.Password?.message ? true : false}
            disabled={!watch("isChangePassword") && (userToEdit ? true : false)}
          >
            <InputLabel htmlFor="outlined-adornment-password">
              Contraseña
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-password"
              type={showPassword ? "text" : "password"}
              {...register("Password")}
              endAdornment={
                <InputAdornment position="start">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    disabled={
                      !watch("isChangePassword") && (userToEdit ? true : false)
                    }
                    edge="end"
                  >
                    {!showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Contraseña"
            />

            {errors.Password?.message && (
              <FormHelperText id="component-error-text">
                {errors.Password.message}
              </FormHelperText>
            )}
          </FormControlGeneral> */}

          <InputPassword
            label="Confirmar contraseña"
            error={errors.ConfirmPassword ? true : false}
            disabled={!watch("isChangePassword") && (userToEdit ? true : false)}
            {...register("ConfirmPassword")}
            showPassword={showPassword}
          />
          {/* <FormControlGeneral
            variant="outlined"
            fullWidth
            error={errors.ConfirmPassword ? true : false}
            disabled={!watch("isChangePassword") && (userToEdit ? true : false)}
          >
            <InputLabel htmlFor="outlined-adornment-confirmpassword">
              Confirmar contraseña
            </InputLabel>
            <OutlinedInput
              id="outlined-adornment-confirmpassword"
              {...register("ConfirmPassword")}
              type={showPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="start">
                  <IconButton
                    aria-label="toggle password visibility"
                    disabled={
                      !watch("isChangePassword") && (userToEdit ? true : false)
                    }
                    edge="end"
                  >
                    {!showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Confirmar contraseña"
            />
            {errors.ConfirmPassword?.message && (
              <FormHelperText id="component-error-text">
                {errors.ConfirmPassword.message}
              </FormHelperText>
            )}
          </FormControlGeneral> */}

          <Box height="auto" width="100%" gap="1rem">
            <ButtonSecondary
              onClick={() => {
                setOpenModal(false);
                reset();
                setUserToEdit(null);
              }}
              content="Cancelar"
            />

            <ButtonPrimary
              type="submit"
              disabled={loading}
              text={loading ? <LoadingPrimarySmall /> : "Guardar usuario"}
              width="150px"
            />
          </Box>
        </Form>
      </Modal>
    </>
  );
};
