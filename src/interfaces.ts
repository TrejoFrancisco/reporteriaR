export interface StateAlert {
  typeIcon: "loading" | "error" | "success" | null;
  message: null | string;
  open: boolean;
}
