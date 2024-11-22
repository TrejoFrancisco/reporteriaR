"use client";

import { DateTime } from "luxon";
import Link from "next/link";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/navigation";

export const NavbarSurvey = () => {
  const router = useRouter();

  return (
    <div className="w-full py-1 flex justify-between items-center">
      <button
        className="text-[#5BA0C3] border border-[#5BA0C3] rounded-md py-2 px-4"
        onClick={() => router.back()}
      >
        <ArrowBackIcon /> Volver
      </button>
      <Link
        className="text-[#5BA0C3] font-semibold"
        href={{
          pathname: `/reporteria/survey/encuestas`,
          query: {
            currentPage: 1,
            startDate: DateTime.now().toFormat("yyyy-MM-dd"),
            endDate: DateTime.now().toFormat("yyyy-MM-dd"),
          },
        }}
      >
        Ir a encuestas
        <ArrowForwardIosIcon />
      </Link>
    </div>
  );
};
