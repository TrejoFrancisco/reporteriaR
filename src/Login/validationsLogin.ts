import { string, object } from "yup";

export const loginDataSchema = object({
  user: string().required("Ingrese su usuario"),
  password: string().required("Ingrese su contraseña"),
});
