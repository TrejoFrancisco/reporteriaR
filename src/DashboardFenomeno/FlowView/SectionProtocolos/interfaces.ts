interface Protocolo {
    ID: number;
    PROTOCOLO: string;
    ESTATUS: number;
    ULTIMAFECHAACTUALZIACION: string;  // También podría transformarse a Date si es necesario
}

export interface ApiResponse {
    status: boolean;
    status_code: number;
    status_message: string;
    data: Protocolo[];
}