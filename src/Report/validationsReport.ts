import * as yup from "yup";
import { ObjectSchema } from "yup";
import { DateDataReport } from "../../app/reporteria/reportes/[{...reportesData}]/interfaces";

export const schemaFilteredReport: ObjectSchema<DateDataReport> = yup
  .object({
    typeDate: yup.string().required("La selección de fecha es obligatoria"),
    startDate: yup
      .string()
      .optional()
      .when("typeDate", ([typeDate], schema) => {
        return typeDate === "1"
          ? schema.required("La fecha inicial es obligatoria")
          : schema.notRequired();
      }),
    endDate: yup
      .string()
      .optional()
      .when("typeDate", ([typeDate], schema) => {
        return typeDate === "1"
          ? schema.required("La fecha final es obligatoria")
          : schema.notRequired();
      }),
  })
  .required();
