import { DataIVR } from "./interfaces";
import { formatNumberWithCommas } from "../utils/formatNumber";
import clsx from "clsx";

export const GeneralIndicatorSection = ({ id, text, value }: DataIVR) => {
  const formatNumber = (number: string | number) => {
    if (typeof value === "number" && value !== 6) {
      return formatNumberWithCommas(value);
    }

    if (typeof value === "number" && value === 6) {
      return `${value}%`;
    }
    return value;
  };
  return (
    <div
      className={clsx(
        "h-28 flex flex-col gap-3 rounded-md p-4 items-center shadow-xl lg:col-span-4 w-full xl:col-span-2 ",
        {
          "bg-white": id !== 6,
          "bg-green-600": id === 6 && typeof value === "number" && value > 85,
          "bg-yellow-500":
            id === 6 && typeof value === "number" && value === 85,
          "bg-red-600": id === 6 && typeof value === "number" && value < 85,
        }
      )}
    >
      <span
        className={clsx("text-lg font-semibold text-gray-700", {
          "text-white": id === 6,
        })}
      >
        {text}
      </span>
      <span className={clsx(" text-3xl font-bold", { "text-white": id === 6 })}>
        {formatNumber(value)}
      </span>
    </div>
  );
};
