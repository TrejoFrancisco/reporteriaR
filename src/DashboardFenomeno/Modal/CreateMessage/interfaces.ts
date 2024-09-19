export interface InfoResponseCreateMessage{
    typeIcon:     "loading" | "error" | "success" | null,
    message:      null | string,
    timeMessage:  number
}