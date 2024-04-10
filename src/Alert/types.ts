import { BoxProps } from "../interfacesStyles";

export interface AlertProps extends BoxProps {
  text: string;
  type: "error" | "warning" | "information" | "success";
  handleClose: (value: boolean) => void;
}
