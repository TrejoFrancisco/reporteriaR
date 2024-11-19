import { object, number, string } from "yup";

export const ladaSchema = object({
  lada: string()
    .matches(/^[0-9]*$/, "Ingrese solo números")
    .length(3, "Ingrese una lada válida")
    .required("Ingrese una lada"),
  car: number().required("Seleccione el CAR"),
});
