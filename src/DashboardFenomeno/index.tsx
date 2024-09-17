"use client";

import { useState } from "react";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import { Box, Text } from "@/src/styles";
import { InputSelect } from "../Input/Select/InputSelect";
import { OptionsView } from "./constans";
import { ContainerMain } from "./styles";
import { FlowView } from "./FlowView/FlowView";
import { SelectChangeEvent } from "@mui/material/Select";
import { AutomationView } from "./AutomationView/AutomationView";
import { LogsView } from "./LogsView/LogsView";
import { TabsGeneral } from "../Tabs";
import { SectionMessageHistory } from "./FlowView/SectionMessageHistory";
import { SectionLadas } from "./FlowView/SectionLadas";

export const DashboardFenomeno = () => {
  const [numberView, setNumberView] = useState<number>(0);

  const OptionView = () => {
    switch (numberView) {
      case 0:
        return <FlowView />;
      case 1:
        return <AutomationView />;
      case 2:
        return <SectionMessageHistory />;
      case 3:
        return <SectionLadas />;
      case 4:
        return <LogsView />;
      default:
        return <FlowView />;
    }
  };

  const handleChange = (event: SelectChangeEvent<unknown>) => {
    setNumberView(event.target.value as number);
  };

  const handleChangeTabs = (event: React.SyntheticEvent, newValue: number) => {
    setNumberView(newValue);
  };

  return (
    <ContainerMain>
      <Box
        height="auto"
        justify="center"
        flexwrap="wrap"
        gap="1rem"
        display="grid"
        columnsBp2="70px 50% 40%"
        padding="1.5rem 1rem"
        justifyitems="center"
        justifyitemsBp2="start"
      >
        <InsertChartIcon
          sx={{
            backgroundColor: "rgb(91, 160, 195, 0.2)",
            padding: 1,
            width: 70,
            height: 70,
            borderRadius: "6px",
            color: "rgb(91, 160, 195)",
          }}
        />
        <Box
          width="auto"
          height="auto"
          gap="0.5rem"
          flexDirection="column"
          alignitems="center"
          widthBp2="100%"
          alignitemsBp2="start"
        >
          <Text fontSize="1.5rem" maxwidth="500px" fontWeight="600">
            Fenómeno natural
          </Text>

          <Text fontSize="1rem" textAlign="start" color="rgb(114, 117, 120)">
            Se muestran la automitzación
          </Text>
        </Box>
      </Box>

      <Box height="auto" padding="0px 20px" width="100%" justify="center">
        <InputSelect
          width="60%"
          options={OptionsView}
          onChange={handleChange}
          value={numberView}
          sx={{
            display: { xs: "flex", md: "none" },
          }}
        />
        <TabsGeneral
          value={numberView}
          onChange={handleChangeTabs}
          tabsOptions={OptionsView}
          sx={{
            display: { xs: "none", md: "flex" },
          }}
          centered
        />
      </Box>

      <OptionView />
      {/* <Container
      display="grid"
      columns="repeat(auto-fit, minmax(230px, 320px))"
      gap="16px"
      gridautorows="min-content"
      displayBp1="none"
      placeitems="center"
      overflow="auto"
      padding="1.5rem"
    >
    </Container> */}

      {/* <Container
      padding="1.5rem 1.5rem 0 1.5rem"
      width="98%"
      height="97%"
      display="none"
      displayBp1="grid"
      justify="start"
      flexDirection="column"
      boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
       backgroundcolor="#fff"
      radius="6px"
      gridRows="1fr 80px"
      columns="1fr"
      justifyitems="center"
    >

    </Container> */}
    </ContainerMain>
  );
};
