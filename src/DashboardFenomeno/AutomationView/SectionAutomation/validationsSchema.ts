import { object, string, number } from "yup";

export const schema = object({
  PIIDAUTOMATIZACION: number().required("El ID es obligatorio"),
  PIMINIMO: number().required("El usuario es obligatorio"),
  PIMAXIMO: number().required("El nombre es obligatorio"),
});
