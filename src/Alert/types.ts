import { BoxProps } from "../interfacesStyles";

export interface AlertProps extends BoxProps {
  text: string | null;
  type: "loading" | "error" | "warning" | "information" | "success" | null;
  handleClose: (event: React.SyntheticEvent | Event, reason?: string) => void;
  open: boolean;
  autoHideDuration?: number;
}
