import { HeaderSurvey } from "./HeaderSurvey";
import { FiltersSection } from "./FiltersSection";
import { IndicatorsGeneral } from "./IndicatorsGeneral";
import BarRace from "../BarRace";
import DoughnutChart from "../DoughnutChart";
import GroupedBarChart from "../GroupedBarChart";
import { ErrorsEncuestas } from "./ErrorsEncuestas";

export const DashboardSurvey = () => {
  return (
    <>
      <FiltersSection />
      <IndicatorsGeneral />
      <div className="w-full grid grid-cols-5 gap-4 ">
        <div className="p-4 bg-white shadow-lg rounded-md col-span-3">
          <BarRace />
        </div>

        <div className="p-4 bg-white shadow-lg rounded-md col-span-2">
          <DoughnutChart />
        </div>
      </div>

      <div className="w-full grid grid-cols-5 gap-4 ">
        <div className="p-4 bg-white shadow-lg rounded-md col-span-3">
          <GroupedBarChart />
        </div>

        <div className="w-full col-span-2">
          <ErrorsEncuestas />
        </div>
      </div>
    </>
  );
};
