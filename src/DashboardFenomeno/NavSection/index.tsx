"use client";

import { SelectChangeEvent } from "@mui/material/Select";
import { InputSelect } from "@/src/Input/Select/InputSelect";
import React from "react";
import { OptionsView } from "../constans";
import { TabsGeneral } from "@/src/Tabs";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
export const NavSection = () => {
  const router = useRouter();
  const pathname = usePathname();
  const handleChange = (event: SelectChangeEvent<unknown>) => {
    if (
      event.target.value === "/reporteria/fenomenoNatural" ||
      event.target.value === "/reporteria/fenomenoNatural/automatizacion"
    ) {
      router.push(event.target.value as string);
      return;
    }
    router.push(`${event.target.value}?currentPage=1&order=1` as string);
  };

  const handleChangeTabs = (event: React.SyntheticEvent, newValue: number) => {
    const urlIndexFind = OptionsView[newValue];
    if (
      urlIndexFind.value === "/reporteria/fenomenoNatural" ||
      urlIndexFind.value === "/reporteria/fenomenoNatural/automatizacion"
    ) {
      router.push(urlIndexFind.value as string);
      return;
    }
    router.push(`${urlIndexFind.value}?currentPage=1&order=1` as string);
  };

  return (
    <div className="w-full flex justify-center items-center py-5">
      <InputSelect
        width="100%"
        options={OptionsView}
        onChange={handleChange}
        value={pathname}
        sx={{
          display: { xs: "flex", md: "none" },
        }}
      />
      <TabsGeneral
        value={OptionsView.findIndex((option) => option.value === pathname)}
        onChange={handleChangeTabs}
        tabsOptions={OptionsView}
        sx={{
          display: { xs: "none", md: "flex" },
        }}
        centered
      />
    </div>
  );
};
