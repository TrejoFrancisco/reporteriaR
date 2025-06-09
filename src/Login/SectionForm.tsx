"use client";

import React, { useRef, useState } from "react";
import { InputText } from "../Input/Text/InputText";
import { InputPassword } from "../Input/Password/InputPassword";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { InfoResponseLogin } from "./interfaces";
import { SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginDataSchema } from "./validationsLogin";
import { AlertDialog } from "@/src/Alert";

type Inputs = {
  user: string;
  password: string;
};

export const SectionForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const initialStateAlert = useRef({
    typeIcon: null,
    message: null,
    open: false,
  });
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseLogin>({
      typeIcon: null,
      message: null,
      open: false,
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: yupResolver(loginDataSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setInfoResponseUpdateUser({
      typeIcon: "loading",
      message: "Ingresando...",
      open: true,
    });

    const responseNextAuth = await signIn("credentials", {
      user: data.user,
      userSecret: data.password,
      redirect: false,
    });

    if (responseNextAuth?.error) {
      setInfoResponseUpdateUser({
        open: true,
        message: responseNextAuth.error,
        typeIcon: "error",
      });

      setTimeout(
        () =>
          setInfoResponseUpdateUser({
            ...initialStateAlert.current,
            typeIcon: "error",
          }),
        3000
      );
      return;
    }
    setInfoResponseUpdateUser({
      open: true,
      message: "Usuario autenticado correctamente",
      typeIcon: "success",
    });

    setTimeout(() => router.push("/reporteria/reportes?currentPage=1"), 2000);
  };
  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setInfoResponseUpdateUser(initialStateAlert.current);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2 flex flex-col">
        <label htmlFor="email" className="text-[#1B2F6B]">
          Correo electrónico
        </label>
        <InputText
          id="email"
          placeholder="nombre@ejemplo.com"
          {...register("user")}
          errorMessage={errors.user?.message}
        />
      </div>
      <div className="space-y-2 flex flex-col">
        <label htmlFor="password" className="text-[#1B2F6B]">
          Contraseña
        </label>
        <div className="relative w-full">
          <InputPassword
            id="password"
            placeholder="Ingrese su contraseña"
            {...register("password")}
            errorMessage={errors.password?.message}
            showPassword={showPassword}
            toggleShowPassword={() => setShowPassword(!showPassword)}
          />
        </div>
      </div>
      <button className="w-full bg-[#002077] hover:bg-[#1B2F6B] text-white p-3 rounded-lg">
        Iniciar sesión
      </button>

      <AlertDialog
        text={infoResponseUpdateUser.message}
        type={infoResponseUpdateUser.typeIcon}
        handleClose={handleClose}
      />
    </form>
  );
};
