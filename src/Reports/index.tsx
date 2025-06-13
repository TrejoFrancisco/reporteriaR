// import Fab from "@mui/material/Fab";
// import AddIcon from "@mui/icons-material/Add";
// import Tooltip from "@mui/material/Tooltip";
// import IconButton from "@mui/material/IconButton";

import { TableReports } from "@/src/Tables/Reports";
import { ListResportsProps } from "./interfaces";
import { ContainerGrid } from "./ContainerGrid";
import Button from "@mui/material/Button";

import { getDataReport } from "../services/api/reports";

export const ListReports = async ({
  pageNumber,
  search,
}: ListResportsProps) => {
  const listReports = await getDataReport(pageNumber, 10);

  return (
    <>
      <div className="w-full lg:flex p-6 h-full bg-white shadow-md rounded-lg flex-col hidden">
        <TableReports
          pageNumber={pageNumber}
          search={search}
          listReports={listReports?.data}
        />
        {/* <Tooltip title="Agregar un nuevo reporte" placement="top" arrow>
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            zIndex: 2,
            position: "fixed",
            right: "5%",
            bottom: "5%",
            backgroundColor: "#2B4B8C",
            "&:hover": {
              backgroundColor: "#1B2F6B",
            },
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip> */}
      </div>

      <ContainerGrid
        pageNumber={pageNumber}
        search={search}
        listReports={listReports?.data}
      />
    </>
  );
};
