import { BoxProps } from "../interfacesStyles";

export interface AlertProps extends BoxProps {
  text: string;
  type: "loading" | "error" | "warning" | "information" | "success";
  handleClose: (event: React.SyntheticEvent | Event, reason?: string) => void;
  open: boolean;
  timeMessage: number;
}
