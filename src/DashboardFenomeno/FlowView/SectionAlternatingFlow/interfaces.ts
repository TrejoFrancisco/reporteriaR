
interface alternatingFlow {
    ID: number;
    MENSAJE: string;
    ESTATUS: number;
}

export interface dataResponseAlternatingFlow{
    status: boolean;
    status_code: number;
    status_message: string;
    data: alternatingFlow[];
}


export interface InfoResponseUpdateFlujo {
    typeIcon:     "loading" | "error" | "success" | null,
    message:      null | string,
    timeMessage:  number;
}