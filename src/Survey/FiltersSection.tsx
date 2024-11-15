"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DropDownMenu } from "@/src/DropDownMenu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import { DateTime } from "luxon";
import DateProvider from "@/src/providers/LocalizationProvider ";
import { DatePickerGeneral } from "@/src/styles";
import { useState } from "react";
import { ButtonPrimary } from "../Button/Primary/ButtonPrimary";

export const FiltersSection = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [startDate, setStartDate] = useState(searchParams.get("startDate"));
  const [endDate, setEndDate] = useState(searchParams.get("endDate"));

  const options = [
    { id: 0, label: "Actual" },
    { id: 1, label: "De esta semana" },
  ];
  const order = Number(searchParams.get("order"));
  //   const startDate = searchParams.get("startDate");
  //   const endDate = searchParams.get("endDate");

  const handleChange = ({ id, label }: { id: number; label: string }) => {
    const params = new URLSearchParams(searchParams);
    params.set("order", id.toString());
    replace(`${pathname}?${params.toString()}`);
    return;
  };

  const handleChangeStartDate = (date: DateTime | null) => {
    if (date) {
      setStartDate(date.toFormat("yyyy-MM-dd"));
    }

    // const params = new URLSearchParams(searchParams);
    // if (date) {
    //   params.set("startDate", date?.toFormat("yyyy-MM-dd"));
    // }
    // replace(`${pathname}?${params.toString()}`);
  };

  const handleChangeEndDate = (date: DateTime | null) => {
    if (date) {
      setEndDate(date.toFormat("yyyy-MM-dd"));
    }
    // const params = new URLSearchParams(searchParams);
    // if (date) {
    //   params.set("startDate", date?.toFormat("yyyy-MM-dd"));
    // }
    // replace(`${pathname}?${params.toString()}`);
  };

  const addParamsToRoute = () => {
    if (startDate && endDate) {
      const params = new URLSearchParams(searchParams);
      params.set("startDate", startDate);
      params.set("endDate", endDate);
      replace(`${pathname}?${params.toString()}`);
    }
  };

  return (
    <div className="w-full grid grid-cols-1 justify-center md:grid-cols-2 gap-4 py-4 lg:grid-cols-3 xl:grid-cols-12">
      {startDate || endDate ? (
        <button className="text-[#5BA0C3] hover:underline lg:col-span-3 xl:col-span-2">
          Limpiar todo
        </button>
      ) : (
        <div className="lg:col-span-3 xl:col-span-2"></div>
      )}
      <DropDownMenu
        className="xl:col-span-3"
        text={
          <>
            <p className=" m-0 ">Encuestas: {options[order].label}</p>
            <KeyboardArrowDownIcon />
          </>
        }
        itemSelected={order}
        selectItem={handleChange}
        items={options}
      />
      <DateProvider>
        <DatePickerGeneral
          className="w-full xl:col-span-3"
          value={DateTime.fromISO(startDate as string)}
          onChange={handleChangeStartDate}
        />
      </DateProvider>

      <DateProvider>
        <DatePickerGeneral
          className="w-full xl:col-span-3"
          value={DateTime.fromISO(endDate as string)}
          onChange={handleChangeEndDate}
        />
      </DateProvider>
      <ButtonPrimary
        text="Buscar"
        className="md:col-span-2 lg:col-span-3 xl:col-span-1"
        onClick={() => addParamsToRoute()}
      />
    </div>
  );
};
