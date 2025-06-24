import { object, string, number, boolean, ref } from "yup";


export const creatUserSchema = object({
    Nombre: string().required("El nombre es obligatorio"),
    Usuario: string().required("El usuario es obligatorio"),
    Rol: string().required("Seleccione un rol"),
    Grupo: string().required("Seleccione un grupo"),
    IDUserMod: number(),
    isChangePassword: boolean(),
    Password: string().when("isChangePassword", ([isChangePassword], schema) => {
      return isChangePassword
        ? schema.required("La contraseña es obligatoria")
        : schema.optional();
    }),
    ConfirmPassword: string()
      .when("isChangePassword", ([isChangePassword], schema) => {
        return isChangePassword
          ? schema.required("La confrimación de la contraseña es obligatoria")
          : schema.optional();
      })
      .oneOf([ref("Password")], "Las contraseñas no coinciden"),
  });