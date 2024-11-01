interface Protocolo {
    ID: number;
    PROTOCOLO: string;
    ESTATUS: number;
    ULTIMAFECHAACTUALZIACION: string;
}

export interface ApiResponse {
    status: boolean;
    status_code: number;
    status_message: string;
    data: Protocolo[];
}

export interface InfoResponseUpdateProtocolo {
    typeIcon:     "loading" | "error" | "success" | null,
    message:      null | string,
    timeMessage:  number;
}