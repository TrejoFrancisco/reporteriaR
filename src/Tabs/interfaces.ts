import { TabsOwnProps } from "@mui/material/Tabs";

export interface tabOption {
  value: number;
  label: string;
}

export interface PorpsTabsGeneral extends TabsOwnProps {
  tabsOptions: tabOption[];
}
