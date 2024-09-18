import {object, string} from 'yup';

export const messageSchema = object({
  mensaje: string().required("Ingrese el mensaje")
});