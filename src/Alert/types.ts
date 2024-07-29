import { BoxProps } from "../interfacesStyles";

export interface AlertProps extends BoxProps {
  text: string;
  type: "error" | "warning" | "information" | "success";
  handleClose: (event: React.SyntheticEvent | Event, reason?: string) => void
  loading: boolean;
}
