// "use client";

// import { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { useSession } from "next-auth/react";
import axios from "axios";
import { DateTime } from "luxon";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormHelperText from "@mui/material/FormHelperText";
import Select from "@mui/material/Select";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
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
import { ReportsFoundData } from "./interfaces";
import { CardsView } from "@/src/FilteredReports/CardsView";
import { yupResolver } from "@hookform/resolvers/yup";
import { schemaFilteredReport } from "../../../../src/Report/validationsReport";
import { TableReportDetail } from "@/src/Tables/ReportsDetails";
import { ReportView } from "@/src/Report";

export default function Report({ searchParams }: ReportProps) {
  console.log(searchParams);

  // const [filteredDataReport, setFilteredDataReport] =
  //   useState<ReportsFoundData | null>(null);
  // const [loading, setLoading] = useState(false);
  // const {
  //   handleSubmit,
  //   watch,
  //   control,
  //   setError,
  //   formState: { errors },
  // } = useForm<DateDataReport>({
  //   resolver: yupResolver(schemaFilteredReport),
  // });
  // const { data: session } = useSession();

  // const { startDate, typeDate } = watch();

  // const TypeDate = [
  //   { id: 1, Title: "Rango de fechas" },
  //   { id: 2, Title: "Hoy" },
  //   { id: 3, Title: "Ayer" },
  //   { id: 4, Title: "Esta semana" },
  //   { id: 5, Title: "La semana pasada" },
  //   { id: 6, Title: "Este mes" },
  //   { id: 7, Title: "El mes pasado" },
  //   { id: 8, Title: "Este año" },
  //   { id: 9, Title: "El año pasado" },
  //   { id: 10, Title: "Ultimos x días" },
  // ];

  // const filterDataReport: SubmitHandler<DateDataReport> = async (data) => {
  //   setLoading(true);
  //   try {
  //     const response = await axios.post(
  //       `${process.env.NEXT_PUBLIC_WEB_SERVICES}Users/GetInfoReportes`,
  //       {
  //         idReporte: searchParams.id,
  //         param1: data.startDate,
  //         param2: data.endDate,
  //         param3: "null",
  //         param4: "null",
  //         param5: "null",
  //         param6: "null",
  //         param7: "null",
  //         param8: "null",
  //         param9: "null",
  //         param10: "null",
  //         page: "1",
  //         pageSize: "2"
  //       },
  //       {
  //         headers: {
  //           "Content-Type": "application/x-www-form-urlencoded",
  //           Authorization: `Bearer ${session?.user.access_token}`,
  //         },
  //       }
  //     );
  //     setFilteredDataReport(response.data);

  //     console.log(response);

  //     setLoading(false);
  //   } catch (error) {
  //     setLoading(false);
  //     return null;
  //   }
  // };

  // const disabledInputs = () => {
  //   return typeDate !== 1;
  // };

  // const compareDate = (secondDate: DateTime) => {
  //   const firstDate = DateTime.fromFormat(startDate as string, "yyyy-MM-dd");
  //   if (firstDate?.toString() >= secondDate.toString()) {
  //     setError("endDate", {
  //       message: "La fecha final no puede ser antes que la inicial",
  //     });
  //   }
  // };
  console.log("Hola desde los reportes");
  const reportId = searchParams.id || "";
  const reportName = searchParams.reportName || "";

  return (
    <ReportView reportId={reportId} reportName={reportName} />

    // <Container overflow="auto" justify="start" flexDirection="column">
    //   <Text
    //     padding="30px 30px"
    //     borderbottom="1px solid rgb(231, 232, 232)"
    //     fontSize="1.25rem"
    //     width="100%"
    //     fontWeight="600"
    //     color="#5290C4"
    //   >
    //     {searchParams.reportName}
    //   </Text>
    //   <Box
    //     display="grid"
    //     height="auto"
    //     columns="repeat(auto-fill, minmax(260px, 1fr))"
    //     padding="20px 30px"
    //     gap="16px"
    //     alignitems="start"
    //   >
    //     <Controller
    //       control={control}
    //       name="typeDate"
    //       render={({ field }) => (
    //         <FormControlGeneral error={errors.typeDate?.message ? true : false}>
    //           <InputLabel id="demo-simple-select-error-label">
    //             Fecha relativa
    //           </InputLabel>
    //           <Select
    //             labelId="demo-simple-select-error-label"
    //             id="demo-simple-select-error"
    //             label="Fecha relativa"
    //             value={field.value}
    //             onChange={(e) => {
    //               field.onChange(e.target.value);
    //             }}
    //             onBlur={field.onBlur}
    //             name={field.name}
    //           >
    //             {TypeDate.map((date) => (
    //               <MenuItem value={date.id} key={date.id}>
    //                 {date.Title}
    //               </MenuItem>
    //             ))}
    //           </Select>
    //           <FormHelperText>{errors.typeDate?.message}</FormHelperText>
    //         </FormControlGeneral>
    //       )}
    //     />

    //     <Controller
    //       control={control}
    //       name="startDate"
    //       render={({ field }) => (
    //         <DateProvider>
    //           <DatePickerGeneral
    //             {...field}
    //             disabled={disabledInputs()}
    //             label={"Fecha inicial"}
    //             value={DateTime.fromISO(field.value as string)}
    //             onChange={(date) => {
    //               field.onChange(date?.toFormat("yyyy-MM-dd"));
    //             }}
    //             name={field.name}
    //             slotProps={{
    //               textField: {
    //                 error: errors.startDate?.message ? true : false,
    //                 helperText: errors.startDate?.message,
    //               },
    //             }}
    //           />
    //         </DateProvider>
    //       )}
    //     />

    //     <Controller
    //       control={control}
    //       name="endDate"
    //       render={({ field }) => (
    //         <DateProvider>
    //           <DatePickerGeneral
    //             minDate={DateTime.fromFormat(
    //               startDate ?? DateTime.now().toString(),
    //               "yyyy-MM-dd"
    //             )}
    //             disabled={disabledInputs()}
    //             {...field}
    //             value={DateTime.fromISO(field.value as string)}
    //             onChange={(date) => {
    //               field.onChange(date?.toFormat("yyyy-MM-dd"));
    //               compareDate(date as DateTime);
    //             }}
    //             name={field.name}
    //             label={"Fecha final"}
    //             slotProps={{
    //               textField: {
    //                 error: errors.endDate?.message ? true : false,
    //                 helperText: errors.endDate?.message,
    //               },
    //             }}
    //           />
    //         </DateProvider>
    //       )}
    //     />

    //     <ButtonPrimary
    //       variant="contained"
    //       fullWidth
    //       onClick={handleSubmit(filterDataReport)}
    //     >
    //       Buscar
    //     </ButtonPrimary>
    //   </Box>
    //   <Backdrop open={loading} sx={{ color: "#fff", zIndex: 5 }}>
    //     <CircularProgress color="inherit" />
    //   </Backdrop>

    //   {filteredDataReport && (
    //     <CardsView filteredDataReport={filteredDataReport} />
    //   )}

    //   {!loading && !filteredDataReport && (
    //     <Text
    //       color="rgb(186, 186, 186)"
    //       fontWeight="500"
    //       height="30%"
    //       aligntems="center"
    //       display="flex"
    //       width="100%"
    //       textAlign="center"
    //       justify="center"
    //     >
    //       Modifique los parámetros para encontrar reportes
    //     </Text>
    //   )}

    //   <Container
    //     padding="24px"
    //     display="none"
    //     displayBp1="flex"
    //     justify="start"
    //     flexDirection="column"
    //     height="auto"
    //   >
    //     {!loading && filteredDataReport && filteredDataReport?.valores.length > 1 && (
    //       <Box
    //         flexDirection="column"
    //         height="100%"
    //         backgroundcolor="#fff"
    //         radius="6px"
    //         boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
    //         padding="0 30px"
    //       >
    //         <TableReportDetail filteredDataReport={filteredDataReport} />
    //       </Box>
    //     )}
    //   </Container>
    // </Container>
  );
}
