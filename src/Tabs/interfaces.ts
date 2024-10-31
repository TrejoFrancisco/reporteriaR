import { TabsOwnProps } from "@mui/material/Tabs";

export interface tabOption {
  value: number | string;
  label: string;
}

export interface PorpsTabsGeneral extends TabsOwnProps {
  tabsOptions: tabOption[];
}
