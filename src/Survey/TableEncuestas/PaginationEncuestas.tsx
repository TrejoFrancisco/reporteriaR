"use client";

import Pagination from "@mui/material/Pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const PaginationEncuestas = ({ totalPages }: { totalPages: number }) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const currentPage = Number(searchParams.get("currentPage")) || 1;

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("currentPage", value.toString());
    replace(`${pathname}?${params.toString()}`);
    return;
  };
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
