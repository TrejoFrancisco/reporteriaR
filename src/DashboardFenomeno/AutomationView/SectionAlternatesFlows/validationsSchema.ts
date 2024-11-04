import { object, string, number } from 'yup';

export const schema = object({
    minValue: number().required("El usuario es obligatorio"),
    maxValue: number().required("El nombre es obligatorio")
});