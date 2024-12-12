import { DataIVR } from "./interfaces";
import { formatNumberWithCommas } from "../utils/formatNumber";

export const GeneralIndicatorSection = ({ id, text, value }: DataIVR) => {
  return (
    <div className="h-auto flex flex-col gap-3 bg-green-600 rounded-md p-2 items-center shadow-md shadow-green-200 lg:col-span-4 w-full xl:col-span-2">
      <span className="text-xl text-white font-light">{text}</span>
      <span className="text-white text-3xl font-semibold">
        {typeof value === "number" ? formatNumberWithCommas(value) : value}
      </span>
    </div>
  );
};
