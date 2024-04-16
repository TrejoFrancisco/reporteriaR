"use client";

import { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { useSession } from "next-auth/react";
import axios from "axios";
import { DateTime } from "luxon";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormHelperText from "@mui/material/FormHelperText";
import Select from "@mui/material/Select";

import DateProvider from "@/src/providers/LocalizationProvider ";
import {
  Box,
  ButtonPrimary,
  Container,
  DatePickerGeneral,
  FormControlGeneral,
  Text,
} from "@/src/styles";
import { DateDataReport, ReportProps } from "./interfaces";
import { ReportFound } from "./interfaces";
import { CardsView } from "@/src/FilteredReports/CardsView";
import { yupResolver } from "@hookform/resolvers/yup";
import { schemaFilteredReport } from "./validationsReport";

export default function Report({ params }: ReportProps) {
  const { data: session } = useSession();
  const [filteredDataReport, setFilteredDataReport] = useState<ReportFound[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const {
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<DateDataReport>({
    resolver: yupResolver(schemaFilteredReport),
  });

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

  const filterDataReport: SubmitHandler<DateDataReport> = async (data) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}obtieneInfoReporte`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${session?.user.access_token}`,
          },
          params: {
            idReporte: params.reportId,
            param1: data.startDate,
            param2: data.endDate,
            param3: "null",
            param4: "null",
            param5: "null",
            param6: "null",
            param7: "null",
            param8: "null",
            param9: "null",
            param10: "null",
          },
        }
      );
      setFilteredDataReport(response.data.resultado);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
  };
  const startDate = watch("startDate");

  return (
    <Container overflow="auto" justify="start" flexDirection="column">
      <Text
        padding="20px 30px"
        borderbottom="1px solid rgb(231, 232, 232)"
        fontSize="1.25rem"
        width="100%"
        fontWeight="600"
      >
        Reporte
      </Text>
      <Box
        display="grid"
        height="auto"
        columns="repeat(auto-fill, minmax(260px, 1fr))"
        padding="20px 30px"
        gap="16px"
        alignitems="start"
      >
        <Controller
          control={control}
          name="typeDate"
          render={({ field }) => (
            <FormControlGeneral error={errors.typeDate?.message ? true : false}>
              <InputLabel id="demo-simple-select-error-label">
                Fecha relativa
              </InputLabel>
              <Select
                labelId="demo-simple-select-error-label"
                id="demo-simple-select-error"
                label="Fecha relativa"
                value={field.value}
                onChange={(e) => {
                  field.onChange(e.target.value);
                }}
                onBlur={field.onBlur}
                name={field.name}
              >
                {TypeDate.map((date) => (
                  <MenuItem value={date.id} key={date.id}>
                    {date.Title}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.typeDate?.message}</FormHelperText>
            </FormControlGeneral>
          )}
        />

        <Controller
          control={control}
          name="startDate"
          render={({ field }) => (
            <DateProvider>
              <DatePickerGeneral
                {...field}
                label={"Fecha inicial"}
                value={DateTime.fromISO(field.value as string)}
                onChange={(date) =>
                  field.onChange(date?.toFormat("dd-MM-yyyy"))
                }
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
                minDate={DateTime.fromISO(startDate as string)}
                {...field}
                value={DateTime.fromISO(field.value as string)}
                onChange={(date) =>
                  field.onChange(date?.toFormat("dd-MM-yyyy"))
                }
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
          variant="contained"
          fullWidth
          onClick={handleSubmit(filterDataReport)}
        >
          Buscar
        </ButtonPrimary>
      </Box>

      <CardsView filteredDataReport={filteredDataReport} />
    </Container>
  );
}
