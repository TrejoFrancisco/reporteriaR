"use client";

import React, { useState } from "react";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { InputText } from "@/src/Input/Text/InputText";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DataProtocolo, InfoResponseUpdateAutomation } from "./interfaces";
import { schema } from "./validationsSchema";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { editValuesAutomatizacion } from "@/src/services/api/phenomenon";

export const FormEdit = ({
  PIIDAUTOMATIZACION,
  PIMAXCONTINGENCIA,
  PIMAXCONTINUIDAD,
  PIMINCONTINGENCIA,
  PIMINCONTINUIDAD,
}: DataProtocolo) => {
  const [editInfoIVR, setEditinfoIVR] = useState(false);
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseUpdateAutomation>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });
  const { data: session } = useSession();
  const router = useRouter();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<DataProtocolo>({
    resolver: yupResolver(schema),
    defaultValues: {
      PIIDAUTOMATIZACION: PIIDAUTOMATIZACION,
      PIMAXCONTINGENCIA: PIMAXCONTINGENCIA,
      PIMAXCONTINUIDAD: PIMAXCONTINUIDAD,
      PIMINCONTINGENCIA: PIMINCONTINGENCIA,
      PIMINCONTINUIDAD: PIMINCONTINUIDAD
    },
  });

  const onSubmit = async (data: DataProtocolo) => {
    console.log(data);
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Actualuzando valores de llamada...",
    });

    const responseNextAuth = await editValuesAutomatizacion(
      session?.user.access_token as string,
      data
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo actualizar los valores",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Valores actualizados correctamente",
      typeIcon: "success",
      timeMessage: end - start,
    });
    router.refresh();
    setEditinfoIVR(false);
  };

  return (
    <form
      className="flex flex-wrap w-full justify-evenly gap-y-4 p-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="w-full flex justify-end">
        {editInfoIVR ? (
          <>
            <ButtonSecondary
              text="Cancelar"
              marginRight="8px"
              onClick={() => {
                setEditinfoIVR(false);
                reset();
              }}
            />
            <ButtonPrimary
              text="Guardar"
              width="100px"
              alignSelf="flex-end"
              height="40px"
              type="submit"
            />
          </>
        ) : (
          <button
            className="h-10 w-20 border-none text-[#1b2f6b] cursor-pointer bg-transparent font-semibold"
            onClick={() => setEditinfoIVR(true)}
          >
            Editar
          </button>
        )}
      </div>
      <div className="w-full max-w-56 flex justify-between flex-col gap-2">
        <label className="text-sm w-full">Inicio continuidad</label>

        {editInfoIVR ? (
          <InputText
            height="40px"
            id="min-calls-ivr"
            width="100%"
            {...register("PIMINCONTINUIDAD")}
          />
        ) : (
          <span className="w-full h-12 px-3 flex items-center border border-transparent">
            {PIMINCONTINUIDAD}
          </span>
        )}
      </div>
      <div className="w-full max-w-56 flex justify-between flex-col gap-2">
        <label className="text-sm w-full">Término continuidad</label>
        {editInfoIVR ? (
          <InputText
            height="40px"
            id="max-calls-ivr"
            {...register("PIMAXCONTINUIDAD")}
          />
        ) : (
          <span className="w-full h-12 px-3 flex items-center border border-transparent">
            {PIMAXCONTINUIDAD}
          </span>
        )}
      </div>
      <div className="w-full max-w-56 flex justify-between flex-col gap-2">
        <label className="text-sm w-full">Inicio contingencia</label>
        {editInfoIVR ? (
          <InputText
            height="40px"
            id="max-calls-ivr"
            {...register("PIMINCONTINGENCIA")}
          />
        ) : (
          <span className="w-full h-12 px-3 flex items-center border border-transparent">
            {PIMINCONTINGENCIA}
          </span>
        )}
      </div>
      <div className="w-full max-w-56 flex justify-between flex-col gap-2">
        <label className="text-sm w-full">Término contingencia</label>
        {editInfoIVR ? (
          <InputText
            height="40px"
            id="max-calls-ivr"
            {...register("PIMAXCONTINGENCIA")}
          />
        ) : (
          <span className="w-full h-12 px-3 flex items-center border border-transparent">
            {PIMAXCONTINGENCIA}
          </span>
        )}
      </div>
    </form>
  );
};
