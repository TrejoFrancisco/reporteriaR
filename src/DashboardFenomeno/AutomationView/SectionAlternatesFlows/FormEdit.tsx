"use client";

import React, { useState } from "react";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { InputText } from "@/src/Input/Text/InputText";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DataIVRV } from "./interfaces";
import { schema } from "./validationsSchema";

export const FormEdit = ({ minValue, maxValue }: DataIVRV) => {
  const [editInfoIVR, setEditinfoIVR] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<DataIVRV>({
    resolver: yupResolver(schema),
    defaultValues: {
      minValue: minValue,
      maxValue: maxValue,
    },
  });

  const onSubmit = (data: DataIVRV ) => {

    console.log(data);
    setEditinfoIVR(false);
    
  }

  return (
    <form className="flex flex-wrap w-full justify-evenly gap-y-4 p-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="w-full flex justify-end">
        {editInfoIVR ? (
          <ButtonPrimary
            text="Guardar"
            width="100px"
            alignSelf="flex-end"
            height="40px"
            type="submit"
          />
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
        <label className="text-sm w-full">Minimo de llamadas</label>

        {editInfoIVR ? (
          <InputText
            height="40px"
            id="min-calls-ivr"
            width="100%"
            {...register("minValue")}
          />
        ) : (
          <span className="w-full h-12 px-3 flex items-center border border-transparent">
            {minValue}
          </span>
        )}
      </div>
      <div className="w-full max-w-56 flex justify-between flex-col gap-2">
        <label className="text-sm w-full">Maximo de llamadas</label>
        {editInfoIVR ? (
          <InputText
            height="40px"
            id="max-calls-ivr"
            {...register("maxValue")}
          />
        ) : (
          <span className="w-full h-12 px-3 flex items-center border border-transparent">
            {maxValue}
          </span>
        )}
      </div>
    </form>
  );
};
