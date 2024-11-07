export interface DataIVRV{
    PIMINIMO: number;
    PIMAXIMO: number;
    PIIDAUTOMATIZACION: number;
}

export interface InfoResponseUpdateAutomation {
    typeIcon:     "loading" | "error" | "success" | null,
    message:      null | string,
    timeMessage:  number;
}