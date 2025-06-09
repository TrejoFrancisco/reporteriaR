export interface InfoResponseLogin{
    typeIcon:     "loading" | "error" | "success" | null;
    message:      null | string;
    open: boolean;
}