import { Dashboard } from "@/app/reporteria/dashboards/interfaces";
import { ReportsFoundData } from "@/app/reporteria/reportes/[...reportData]/interfaces";
import { Report } from "@/app/reporteria/reportes/interfaces"; 
import { User } from "@/app/reporteria/users/interfaces";
import { Dispatch, SetStateAction } from "react";

export interface StyledCellProps {
  color?:        string;
  fontWeight?:   string;
  fontSize?:     string;
  textalign?:    string;
  padding?:      string;
  bordertop?:    string;
  borderbottom?: string;
}

export interface StyledRowProps {
  color?:           string;
  fontWeight?:      string;
  fontSize?:        string;
  textalign?:       string;
  padding?:         string;
  bordertop?:       string;
  borderbottom?:    string;
  borderleft?:      string;
  borderright?:     string;
  borderradius?:    string;
  hoverbackground?: string;
  cursor?:          string;
}

export interface TableReportProps {
  dataRepors: Report[];
  handleRouter?: (reportName: string, id: number, ) => void;
}

export interface TableDashboardProps {
  dataDashboards: Dashboard[];
  handleRouter:   (dashboardName: string) => void;

}

export interface TableReportDetailsProps{
  filteredDataReport: ReportsFoundData;
}

export interface TableUsersProps{
  dataUsers:        User[]
  setOpenModal:     Dispatch<SetStateAction<boolean>>
  setUserToEdit:    Dispatch<SetStateAction<User | null>>
  updateUserStatus: (event: React.ChangeEvent<HTMLInputElement>, idUser: number) => Promise<void>
  disabledSwitch:   boolean;
}