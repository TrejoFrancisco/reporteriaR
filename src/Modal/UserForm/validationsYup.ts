import * as yup from "yup";

export const creatUserSchema = yup.object({
  Nombre: yup.string().required("El nombre es obligatorio"),
  Usuario: yup.string().required("El usuario es obligatorio"),
  Rol: yup.number().required("Seleccione un rol"),
  Grupo: yup.number().required("Seleccione un grupo"),
  IDUserMod: yup.number(),
  isChangePassword: yup.boolean(),
  Password: yup
    .string()
    .when("isChangePassword", ([isChangePassword], schema) => {
      return isChangePassword
        ? schema.required("La contraseña es obligatoria")
        : schema.optional();
    }),
  ConfirmPassword: yup
    .string()
    .when("isChangePassword", ([isChangePassword], schema) => {
      return isChangePassword
        ? schema.required("La confrimación de la contraseña es obligatoria")
        : schema.optional();
    })
    .oneOf([yup.ref("Password")], "Las contraseñas no coinciden"),
});
