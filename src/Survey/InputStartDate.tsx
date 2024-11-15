"use client"

import { DateTime } from "luxon";
import DateProvider from "@/src/providers/LocalizationProvider ";
import { DatePickerGeneral } from "@/src/styles";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const InputStartDate = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const startDate = searchParams.get("startDate");
  const handleChangeStartDate = (date: DateTime | null) => {
    const params = new URLSearchParams(searchParams);
    if (date) {
      params.set("startDate", date?.toFormat("yyyy-MM-dd"));
    }
    replace(`${pathname}?${params.toString()}`);
  };
  return (
    <DateProvider>
      <DatePickerGeneral
        value={DateTime.fromISO(startDate as string)}
        onChange={handleChangeStartDate}
      />
    </DateProvider>
  );
};
