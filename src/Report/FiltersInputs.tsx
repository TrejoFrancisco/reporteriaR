"use client";

import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { DateTime } from "luxon";
import { schemaFilteredReport } from "./validationsReport";
import { DateDataReport, FiltersInputsProps } from "./interface";
import { InputSelect } from "../Input/Select/InputSelect";
import DateProvider from "@/src/providers/LocalizationProvider ";
import { DatePickerGeneral } from "@/src/styles";
import { ButtonPrimary } from "../Button/Primary/ButtonPrimary";
import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const FiltersInputs = ({
  relativeDate,
  firstDate,
  secondDate,
}: FiltersInputsProps) => {
  const {
    handleSubmit,
    watch,
    control,
    setError,
    resetField,
    formState: { errors },
  } = useForm<DateDataReport>({
    resolver: yupResolver(schemaFilteredReport),
    defaultValues: {
      typeDate: relativeDate,
      startDate: firstDate,
      endDate: secondDate,
    },
  });

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const { startDate, typeDate, endDate } = watch();

  const filterDataReport: SubmitHandler<DateDataReport> = async (data) => {

    const params = new URLSearchParams(searchParams);
    params.set("currentPage", "1");
    if (data.typeDate === "1" && data.startDate && data.endDate) {
      params.set("typeDate", data.typeDate);
      params.set("startDate", data.startDate);
      params.set("endDate", data.endDate);
      params.set("currentPage", "1");
      replace(`${pathname}?${params.toString()}`);
      return;
    }

    params.set("typeDate", data.typeDate);
    params.delete("startDate");
    params.delete("endDate");
    replace(`${pathname}?${params.toString()}`);
  };
  const TypeDate = [
    { id: "1", Title: "Rango de fechas" },
    { id: "2", Title: "Hoy" },
    { id: "3", Title: "Ayer" },
    { id: "4", Title: "Esta semana" },
    { id: "5", Title: "La semana pasada" },
    { id: "6", Title: "Este mes" },
    { id: "7", Title: "El mes pasado" },
    { id: "8", Title: "Este año" },
    { id: "9", Title: "El año pasado" },
    { id: "10", Title: "Ultimos x días" },
  ];

  const disabledInputs = () => {
    return typeDate !== "1";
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
    if (typeDate !== "1") {
      resetField("startDate");
      resetField("endDate");
    }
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
