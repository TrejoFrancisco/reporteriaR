import { object, string, number } from "yup";

export const schema = object({
  PIIDAUTOMATIZACION: number().required("El ID es obligatorio"),
  PIMINCONTINUIDAD: number().required("El usuario es obligatorio"),
  PIMAXCONTINUIDAD: number().required("El nombre es obligatorio"),
  PIMINCONTINGENCIA: number().required("El nombre es obligatorio"),
  PIMAXCONTINGENCIA: number().required("El nombre es obligatorio"),
});
