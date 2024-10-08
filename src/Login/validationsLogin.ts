import * as yup from 'yup';

export const loginDataSchema = yup.object({
  user: yup.string().required("Ingrese su usuario"),
  password: yup.string().required("Ingrese su contraseña"),
});