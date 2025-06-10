"use client";

import {
  Controller,
  SubmitHandler,
  useFieldArray,
  useForm,
} from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
import { DateTime } from "luxon";
// import { schemaFilteredReport } from "./validationsReport";
import { FiltersInputsProps, FilterItem } from "./interface";
import { InputSelect } from "../Input/Select/InputSelect";
import DateProvider from "@/src/providers/LocalizationProvider ";
import { DatePickerGeneral } from "@/src/styles";
import { ButtonPrimary } from "../Button/Primary/ButtonPrimary";
import { useEffect, useState } from "react";
// import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import * as yup from "yup";
import { generateSchema } from "./validationsReport";
import { yupResolver } from "@hookform/resolvers/yup";
import { AnyObjectSchema, object } from "yup";

export const FiltersInputs = () => {
  // const {
  //   handleSubmit,
  //   watch,
  //   control,
  //   setError,
  //   resetField,
  //   formState: { errors },
  // } = useForm<DateDataReport>({
  //   resolver: yupResolver(schemaFilteredReport),
  //   defaultValues: {
  //     typeDate: relativeDate,
  //     startDate: firstDate,
  //     endDate: secondDate,
  //   },
  // });

  const [validationSchema, setValidationSchema] = useState<AnyObjectSchema>(
    object()
  );

  const pathname = usePathname();
  const { replace } = useRouter();
  const searchParams = useSearchParams();

  const dataFilters = [
    {
      FIIDFILTRO: 1,
      FCNOMBREFILTRO: "Fecha inicial",
      FCTIPO: "FECHA",
      VALUE: searchParams.get("startDate")?.toString() || '',
      OPCIONES: [],
    },

    {
      FIIDFILTRO: 2,
      FCNOMBREFILTRO: "Fecha final",
      FCTIPO: "FECHA",
      VALUE: searchParams.get("endDate")?.toString() || '',
      OPCIONES: [],
    },
  ];

  const {
    handleSubmit,
    watch,
    control,
    setError,
    resetField,
    formState: { errors },
  } = useForm<{ filtersList: FilterItem[] }>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      filtersList: dataFilters,
    },
  });

  const { fields, append, prepend, remove, swap, move, insert } = useFieldArray(
    {
      control, // control props comes from useForm (optional: if you are using FormContext)
      name: "filtersList", // unique name for your Field Array
    }
  );

  // const listDataFilters = async () => {
  //   const response = await getDataListFilters(
  //     session?.user.access_token as string,
  //     { reporte: reportId as string }
  //   );

  //   append(response);
  //   const result = generateSchema(response);
  //   setValidationSchema(result);
  // };

  const filterDataReport = async (filtersList: {
    filtersList: FilterItem[];
  }) => {
    // console.log(filtersList);

    const params = new URLSearchParams(searchParams);
    // params.set("currentPage", "1");
    // if (data.typeDate === "1" && data.startDate && data.endDate) {
    params.set("typeDate", "1");
    params.set("startDate", filtersList.filtersList[0].VALUE);
    params.set("endDate", filtersList.filtersList[1].VALUE);
    params.set("currentPage", "1");
    replace(`${pathname}?${params.toString()}`);
    //   return;
    // }

    // params.set("typeDate", data.typeDate);
    // params.delete("startDate");
    // params.delete("endDate");
    // replace(`${pathname}?${params.toString()}`);
  };

  // const { startDate, typeDate, endDate } = watch();

  // const filterDataReport: SubmitHandler<DateDataReport> = async (data) => {

  //   const params = new URLSearchParams(searchParams);
  //   params.set("currentPage", "1");
  //   if (data.typeDate === "1" && data.startDate && data.endDate) {
  //     params.set("typeDate", data.typeDate);
  //     params.set("startDate", data.startDate);
  //     params.set("endDate", data.endDate);
  //     params.set("currentPage", "1");
  //     replace(`${pathname}?${params.toString()}`);
  //     return;
  //   }

  //   params.set("typeDate", data.typeDate);
  //   params.delete("startDate");
  //   params.delete("endDate");
  //   replace(`${pathname}?${params.toString()}`);
  // };
  // const TypeDate = [
  //   { id: "1", Title: "Rango de fechas" },
  //   { id: "2", Title: "Hoy" },
  //   { id: "3", Title: "Ayer" },
  //   { id: "4", Title: "Esta semana" },
  //   { id: "5", Title: "La semana pasada" },
  //   { id: "6", Title: "Este mes" },
  //   { id: "7", Title: "El mes pasado" },
  //   { id: "8", Title: "Este año" },
  //   { id: "9", Title: "El año pasado" },
  //   { id: "10", Title: "Ultimos x días" },
  // ];

  // const disabledInputs = () => {
  //   return typeDate !== "1";
  // };

  // const compareDate = (secondDate: DateTime) => {
  //   const firstDate = DateTime.fromFormat(startDate as string, "yyyy-MM-dd");
  //   if (firstDate?.toString() >= secondDate.toString()) {
  //     setError("endDate", {
  //       message: "La fecha final no puede ser antes que la inicial",
  //     });
  //   }
  // };

  // useEffect(() => {
  //   if (typeDate !== "1") {
  //     resetField("startDate");
  //     resetField("endDate");
  //   }
  // }, [typeDate]);

  useEffect(() => {
    const result = generateSchema(dataFilters);
    setValidationSchema(result);
  }, [append]);

  return (
    <>
      {fields.map((item, index) => (
        <Controller
          key={item.id}
          control={control}
          name={`filtersList.${index}.VALUE`}
          render={({ field }) => (
            <div className="w-full flex flex-col">
              <label htmlFor="" className="text-sm w-full">
                {item.FCNOMBREFILTRO}
              </label>
              {item.FCTIPO === "SELECT" && (
                <InputSelect
                  width="100%"
                  errorMessage={errors.filtersList?.[index]?.VALUE?.message}
                  {...field}
                  options={item?.OPCIONES?.map((option) => ({
                    value: option.VALUE,
                    label: option.LABEL,
                  }))}
                />
              )}

              {item.FCTIPO === "TEXT" && (
                <InputSelect
                  width="100%"
                  errorMessage={errors.filtersList?.[index]?.VALUE?.message}
                  {...field}
                  options={item.OPCIONES.map((option) => ({
                    value: option.VALUE,
                    label: option.LABEL,
                  }))}
                />
              )}

              {item.FCTIPO === "FECHA" && (
                <DateProvider>
                  <DatePickerGeneral
                    {...field}
                    // disabled={disabledInputs()}
                    // label={"Fecha inicial"}
                    value={DateTime.fromISO(field.value as string)}
                    onChange={(date) => {
                      field.onChange(date?.toFormat("yyyy-MM-dd"));
                    }}
                    name={field.name}
                    slotProps={{
                      textField: {
                        error: errors.filtersList?.[index]?.VALUE?.message
                          ? true
                          : false,
                        helperText: errors.filtersList?.[index]?.VALUE?.message,
                      },
                    }}
                  />
                </DateProvider>
              )}
            </div>
          )}
        />
      ))}
      {/* <Controller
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
      /> */}

      <ButtonPrimary
        fullWidth
        height="40px"
        onClick={handleSubmit(filterDataReport)}
        text="Buscar"
      />
    </>
  );
};
