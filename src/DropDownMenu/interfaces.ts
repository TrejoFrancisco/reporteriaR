import { ReactNode } from "react";

interface item {
    id: number; label: string 
}

export interface PropsDropDownMenu {
  text: ReactNode;
  items:  item[];
  itemSelected: item | null | number;
  selectItem: (item: item) => void;

}
