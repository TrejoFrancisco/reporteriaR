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

import {
  Container,
  Figure,
  ImageGeneral,
  Box,
  Title,
  FormControlGeneral,
  ButtonPrimary,
  SeparatorSpan,
  Text,
  ButtonSeconady,
  Form,
  LoadingPrimarySmall,
} from "@/src/styles";
import RetoCompany from "@/src/images/reto-company.jpg";
import RetoLogo from "@/src/images/logoRetoOficial.png";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { loginDataSchema } from "./login/validationsLogin";
import { Alert } from "@/src/Alert";

type Inputs = {
  user: string;
  password: string;
};

export default function Home() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<Inputs>({
    resolver: yupResolver(loginDataSchema),
  });
  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    const responseNextAuth = await signIn("credentials", {
      user: data.user,
      userSecret: data.password,
      redirect: false,
    });

    if (responseNextAuth?.error) {
      setLoading(false);
      setShowAlert(true);
      return;
    }
    setLoading(true);
    router.push("/home");
  };

  return (
    <Container padding="12px" justify="space-between" flexWrap="wrap">
      <Box
        width="100%"
        widthBp2="50%"
        height="20%"
        heightBp2="100%"
        position="relative"
      >
        <Figure>
          <ImageGeneral
            src={RetoCompany}
            alt="reto-company"
            priority
            style={{
              height: "100%",
              width: "100%",
              borderRadius: "1rem",
              filter: "brightness(50%)",
              boxShadow: "rgba(0, 0, 0, 0.09) 0px 3px 12px",
            }}
          />
        </Figure>
        <Title position="absolute" color="white" textAlign="center">
          Bienvenido a Orion
        </Title>
      </Box>
      <Box width="100%" widthBp2="50%" height="75%" position="relative">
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
          <SeparatorSpan
            width="100%"
            borderTop="1px solid rgb(231, 232, 232)"
          />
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
          <ButtonPrimary variant="contained" fullWidth type="submit" disabled={loading}>
            {loading ? <LoadingPrimarySmall /> : "Ingresar"}
          </ButtonPrimary>
        </Form>
        {showAlert && (
          <Alert
            text="El usuario no existe."
            type="error"
            top="-3%"
            handleClose={setShowAlert}
          />
        )}
      </Box>
    </Container>
  );
}
