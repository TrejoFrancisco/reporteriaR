import {
  ObjectSchema,
  object,
  string,
  AnyObjectSchema,
  AnySchema,
  date,
} from "yup";
import { DateDataReport } from "../../app/reporteria/reportes/[{...reportesData}]/interfaces";
import { FilterItem } from "./interface";

export const schemaFilteredReport: ObjectSchema<DateDataReport> = object({
  typeDate: string().required("La selección de fecha es obligatoria"),
  startDate: string()
    .optional()
    .when("typeDate", ([typeDate], schema) => {
      return typeDate === "1"
        ? schema.required("La fecha inicial es obligatoria")
        : schema.notRequired();
    }),
  endDate: string()
    .optional()
    .when("typeDate", ([typeDate], schema) => {
      return typeDate === "1"
        ? schema.required("La fecha final es obligatoria")
        : schema.notRequired();
    }),
}).required();

export const generateSchema = (filters: FilterItem[]): AnyObjectSchema => {
  const shape: { [key: string]: AnySchema } = {};

  filters.forEach((filter, index) => {
    switch (filter.FCTIPO) {
      case "SELECT":
        shape[`filtersList.${index}.VALUE`] = string().required(
          "Este campo es obligatorio"
        );
        break;
      case "TEXT":
        shape[`filtersList.${index}.VALUE`] = string().required(
          "Este campo es obligatorio"
        );
        break;
      // case "FECHA":
      //   shape[`filtersList.${index}.VALUE`] = date().required(
      //     "Este campo es obligatorio"
      //   );
        break;
      default:
        break;
    }
  });

  return object().shape(shape);
};
