export interface DataFormCreatUser{
    Nombre:            string;
    Usuario:           string;
    Rol:               number;
    Grupo:             number;
    IDUserMod?:        number;
    isChangePassword?: boolean;
    Password?:         string;
    ConfirmPassword?:  string;
} 

export interface TypeRol{
    FIIDROL:     number;
    FCNOMBREROL: string;
}

export interface TypeGroup{
    FIIDGRUPO:     number;
    FCNOMBREGRUPO: string;
}