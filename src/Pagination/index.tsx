"use client";

import React from "react";
import Pagination from "@mui/material/Pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const PaginationGeneral = ({ totalPages }: { totalPages: number }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("currentPage", value.toString());
    replace(`${pathname}?${params.toString()}`);
    return;
  };

  const currentPage = Number(searchParams.get("currentPage")) || 1;
  return (
    <div className="w-full h-20 flex justify-center items-center">
      <Pagination
        count={totalPages}
        onChange={handleChange}
        page={currentPage}
        color="secondary"
      />
    </div>
  );
};
