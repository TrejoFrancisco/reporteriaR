"use client";

import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DateTime } from "luxon";
import { schemaFilteredReport } from "./validationsReport";
import { DateDataReport } from "./interface";
import { InputSelect } from "../Input/Select/InputSelect";
import DateProvider from "@/src/providers/LocalizationProvider ";
import { DatePickerGeneral } from "@/src/styles";
import { ButtonPrimary } from "../Button/Primary/ButtonPrimary";
import { useEffect } from "react";

export const FiltersInputs = () => {
  const {
    handleSubmit,
    watch,
    control,
    setError,
    reset,
    formState: { errors },
  } = useForm<DateDataReport>({
    resolver: yupResolver(schemaFilteredReport),
  });

  const { startDate, typeDate } = watch();

  const filterDataReport: SubmitHandler<DateDataReport> = async (data) => {
    console.log(data);

    // setLoading(true);
    // try {
    //   const response = await axios.post(
    //     `${process.env.NEXT_PUBLIC_WEB_SERVICES}Users/GetInfoReportes`,
    //     {
    //       idReporte: searchParams.id,
    //       param1: data.startDate,
    //       param2: data.endDate,
    //       param3: "null",
    //       param4: "null",
    //       param5: "null",
    //       param6: "null",
    //       param7: "null",
    //       param8: "null",
    //       param9: "null",
    //       param10: "null",
    //       page: "1",
    //       pageSize: "2"
    //     },
    //     {
    //       headers: {
    //         "Content-Type": "application/x-www-form-urlencoded",
    //         Authorization: `Bearer ${session?.user.access_token}`,
    //       },
    //     }
    //   );
    //   setFilteredDataReport(response.data);

    //   console.log(response);

    //   setLoading(false);
    // } catch (error) {
    //   setLoading(false);
    //   return null;
    // }
  };
  const TypeDate = [
    { id: 1, Title: "Rango de fechas" },
    { id: 2, Title: "Hoy" },
    { id: 3, Title: "Ayer" },
    { id: 4, Title: "Esta semana" },
    { id: 5, Title: "La semana pasada" },
    { id: 6, Title: "Este mes" },
    { id: 7, Title: "El mes pasado" },
    { id: 8, Title: "Este año" },
    { id: 9, Title: "El año pasado" },
    { id: 10, Title: "Ultimos x días" },
  ];

  const resetInputsDate = () => {
    if (typeDate === 1) reset({ startDate: "", endDate: "" });
  };

  const disabledInputs = () => {
    return typeDate !== 1;
  };

  const compareDate = (secondDate: DateTime) => {
    const firstDate = DateTime.fromFormat(startDate as string, "yyyy-MM-dd");
    if (firstDate?.toString() >= secondDate.toString()) {
      setError("endDate", {
        message: "La fecha final no puede ser antes que la inicial",
      });
    }
  };

  useEffect(() => {
    resetInputsDate();
  }, [typeDate]);

  return (
    <>
      <Controller
        control={control}
        name="typeDate"
        render={({ field }) => (
          <InputSelect
            width="100%"
            label="Seleccione el tipo de fecha"
            errorMessage={errors.typeDate?.message}
            {...field}
            options={TypeDate.map((rol) => ({
              value: rol.id,
              label: rol.Title,
            }))}
          />
        )}
      />

      <Controller
        control={control}
        name="startDate"
        render={({ field }) => (
          <DateProvider>
            <DatePickerGeneral
              {...field}
              disabled={disabledInputs()}
              label={"Fecha inicial"}
              value={DateTime.fromISO(field.value as string)}
              onChange={(date) => {
                field.onChange(date?.toFormat("yyyy-MM-dd"));
              }}
              name={field.name}
              slotProps={{
                textField: {
                  error: errors.startDate?.message ? true : false,
                  helperText: errors.startDate?.message,
                },
              }}
            />
          </DateProvider>
        )}
      />

      <Controller
        control={control}
        name="endDate"
        render={({ field }) => (
          <DateProvider>
            <DatePickerGeneral
              minDate={DateTime.fromFormat(
                startDate ?? DateTime.now().toString(),
                "yyyy-MM-dd"
              )}
              disabled={disabledInputs()}
              {...field}
              value={DateTime.fromISO(field.value as string)}
              onChange={(date) => {
                field.onChange(date?.toFormat("yyyy-MM-dd"));
                compareDate(date as DateTime);
              }}
              name={field.name}
              label={"Fecha final"}
              slotProps={{
                textField: {
                  error: errors.endDate?.message ? true : false,
                  helperText: errors.endDate?.message,
                },
              }}
            />
          </DateProvider>
        )}
      />

      <ButtonPrimary
        fullWidth
        height="40px"
        onClick={handleSubmit(filterDataReport)}
        text="Buscar"
      />
    </>
  );
};
