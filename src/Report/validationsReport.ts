import * as yup from "yup";
import { ObjectSchema } from "yup";
import { DateDataReport } from "../../app/reporteria/reportes/[{...reportesData}]/interfaces";
import { FilterItem } from "./interface";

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

export const generateSchema = (filters: FilterItem[]): yup.AnyObjectSchema => {
  const shape: { [key: string]: yup.AnySchema } = {};

  filters.forEach((filter, index) => {
    switch (filter.FCTIPO) {
      case "SELECT":
        shape[`filtersList.${index}.VALUE`] = yup
          .string()
          .required("Este campo es obligatorio");
        break;
      case "TEXT":
        shape[`filtersList.${index}.VALUE`] = yup
          .string()
          .required("Este campo es obligatorio");
        break;
      case "FECHA":
        shape[`filtersList.${index}.VALUE`] = yup
          .date()
          .required("Este campo es obligatorio");
        break;
      default:
        break;
    }
  });

  return yup.object().shape(shape);
};
