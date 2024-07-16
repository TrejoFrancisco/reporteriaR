import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { styled } from "@mui/material/styles";
import { StyledTabProps, StyledTabsProps } from "../interfacesStyles";
import { PorpsTabsGeneral } from "./interfaces";
import { TabsOwnProps } from "@mui/material/Tabs";

const StyledTabs = styled((props: TabsOwnProps) => (
  <Tabs
    {...props}
    TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }}
  />
))({
  "& .MuiTabs-indicator": {
    display: "flex",
    justifyContent: "center",
    backgroundColor: "#4479B4",
    borderRadius: 6,
    height: "100%",
  },
});

const StyledTab = styled((props: StyledTabProps) => (
  <Tab disableRipple {...props} />
))(() => ({
  textTransform: "none",
  fontWeight: 600,
  fontSize: 16,
  borderRadius: "6px",
  color: "rgba(179, 181, 183, 0.38) 0px 2px 2px",
  zIndex: 1,
  "&.Mui-selected": {
    color: "#fff",
  },
}));

export const TabsGeneral = ({ tabsOptions, ...rest }: PorpsTabsGeneral) => {
  return (
    <StyledTabs {...rest} aria-label="styled tabs example">
      {tabsOptions.map((option) => (
        <StyledTab key={option.value} label={option.label} />
      ))}
    </StyledTabs>
  );
};
