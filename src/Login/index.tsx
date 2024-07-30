"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import AccountCircle from "@mui/icons-material/AccountCircle";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";

import {
  Figure,
  ImageGeneral,
  FormControlGeneral,
  SeparatorSpan,
  Text,
  ButtonSeconady,
  Form,
} from "@/src/styles";
import RetoLogo from "@/src/images/logoRetoOficial.png";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { loginDataSchema } from "./validationsLogin";
import { AlertDialog } from "@/src/Alert";
import { InfoResponseLogin } from "./interfaces";

type Inputs = {
  user: string;
  password: string;
};

export default function LoginAdmin() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseLogin>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });

  const { register, handleSubmit } = useForm<Inputs>({
    resolver: yupResolver(loginDataSchema),
  });
  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Ingresando...",
    });
    const responseNextAuth = await signIn("credentials", {
      user: data.user,
      userSecret: data.password,
      redirect: false,
    });

    if (responseNextAuth?.error) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "El usuario no existe. Verifique su información",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Usuario autenticado correctamente",
      typeIcon: "success",
      timeMessage: end - start,
    });
    router.push("/reporteria");
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setLoadingAlert(false);
  };

  return (
    <Form
      padding="24px"
      justify="space-around"
      flexDirection="column"
      border="1px solid rgb(231, 232, 232)"
      radius="1rem"
      heightBp2="100%"
      widthBp2="80%"
      alignitems="center"
      onSubmit={handleSubmit(onSubmit)}
      position="relative"
    >
      <Figure width="50%" height="auto">
        <ImageGeneral
          src={RetoLogo}
          alt="reto-company"
          style={{
            height: "100%",
            width: "100%",
          }}
        />
      </Figure>
      <SeparatorSpan width="100%" borderTop="1px solid rgb(231, 232, 232)" />
      <Text
        fontWeight="600"
        fontSize="1.25rem"
        wspace="normal"
        textAlign="center"
      >
        Ingrese sus credenciales
      </Text>
      <FormControlGeneral variant="outlined" fullWidth>
        <InputLabel htmlFor="outlined-adornment-text">Usuario</InputLabel>
        <OutlinedInput
          {...register("user")}
          id="outlined-adornment-text"
          type={"text"}
          endAdornment={
            <InputAdornment position="start">
              <AccountCircle />
            </InputAdornment>
          }
          label="Usuario"
        />
      </FormControlGeneral>
      <FormControlGeneral variant="outlined" fullWidth>
        <InputLabel htmlFor="outlined-adornment-password">
          Contraseña
        </InputLabel>
        <OutlinedInput
          {...register("password")}
          id="outlined-adornment-password"
          type={showPassword ? "text" : "password"}
          endAdornment={
            <InputAdornment position="start">
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleClickShowPassword}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          label="Password"
        />
      </FormControlGeneral>
      <ButtonSeconady variant="text" size="small">
        Recupera tu contraseña
      </ButtonSeconady>
      <ButtonPrimary
        type="submit"
        disabled={loadingAlert}
        text={"Ingresar"}
        fullWidth
      />

      <AlertDialog
        open={loadingAlert}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        timeMessage={infoResponseUpdateUser.timeMessage}
      />
    </Form>
  );
}
