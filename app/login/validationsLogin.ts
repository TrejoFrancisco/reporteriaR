import * as yup from 'yup';

export const loginDataSchema = yup.object({
  user: yup.string().required(),
  password: yup.string().required(),
});