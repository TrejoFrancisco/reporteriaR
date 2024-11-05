export interface ApiResponse {
    status: boolean;
    status_code: number;
    status_message: string;
}

export interface infoDataResponse {
    typeIcon:     "loading" | "error" | "success" | null,
    message:      null | string,
    timeMessage:  number;
}