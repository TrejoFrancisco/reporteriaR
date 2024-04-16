import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterLuxon } from "@mui/x-date-pickers/AdapterLuxon";
import { DateTime } from "luxon";

export default function DateProvider({ children }: { children: React.ReactNode }) {
 
  return (
    <LocalizationProvider dateAdapter={AdapterLuxon} adapterLocale="es-Mx">
      {children}
    </LocalizationProvider>
  );
}
