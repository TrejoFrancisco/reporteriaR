import { ReactNode } from "react";
import {ButtonProps} from "@mui/material/Button";

interface item {
  id: number;
  label: string;
}

export interface PropsDropDownMenu extends ButtonProps {
  text: ReactNode;
  items: item[];
  itemSelected: item | null | number;
  selectItem: (item: item) => void;
}
