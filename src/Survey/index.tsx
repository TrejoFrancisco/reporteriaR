import InsertChartIcon from "@mui/icons-material/InsertChart";
import { HeaderSurvey } from "./HeaderSurvey";
import { FiltersSection } from "./FiltersSection";

export const DashboardSurvey = () => {
  return (
    <div className="w-full h-full overflow-auto p-5">
      <HeaderSurvey />
      <FiltersSection />
    </div>
  );
};
