import { HeaderSurvey } from "./HeaderSurvey";
import { FiltersSection } from "./FiltersSection";
import { IndicatorsGeneral } from "./IndicatorsGeneral";
import BarRace from "../BarRace";
import DoughnutChart from "../DoughnutChart";

export const DashboardSurvey = () => {
  return (
    <div className="w-full flex flex-col overflow-auto p-5 gap-4">
      <HeaderSurvey />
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
    </div>
  );
};
