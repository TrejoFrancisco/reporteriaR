import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import Grow from "@mui/material/Grow";
import { MensajesData, PropsContainerGrid } from "./interfaces";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { getDataNaturalPhonomenon } from "@/src/services/api/phenomenon";
import { TableCell, TableRow } from "@mui/material";
import { SwitchActiveMessage } from "./SwitchActiveMessage";
import { ButtonDeleteMessage } from "./ButtonDeleteMessage";
import { PaginationMessage } from "./PaginationMessage";

export default async function MessageHistoryTable({
  order,
  pageNumber,
}: PropsContainerGrid) {
  const data = await getServerSession(authOptions);
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: "10",
    Order: order,
  };

  const dataListMessage: MensajesData = await getDataNaturalPhonomenon(
    data?.user.access_token as string,
    paramsToGetData
  );

  const dataHeader = [
    {
      id: 1,
      title: "Id",
    },
    {
      id: 2,
      title: "Usuario",
    },
    {
      id: 3,
      title: "Fecha",
    },
    {
      id: 4,
      title: "Mensaje",
    },
    {
      id: 5,
      title: "Activo",
    },

    {
      id: 6,
      title: "Acciones",
    },
  ];

  return (
    <div className="w-full self-start px-6 pt-6 rounded-xl md:grid h-auto bg-white shadow-md grid-rows-[auto_1fr] hidden">
      <Table
        aria-label="customized table"
        className="border-separate"
        style={{ borderSpacing: "0 20px" }}
        size="small"
      >
        <TableHead>
          <TableRow className="text-center">
            {dataHeader.map((cell) => (
              <TableCell
                key={cell.id}
                className="px-4 py-2 font-normal text-gray-500"
                style={{ fontSize: "1rem" }}
              >
                {cell.title}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody
          sx={{
            "tr:nth-of-type(even)": {
              backgroundColor: "rgb(235, 235, 235)",
            },
          }}
        >
          {dataListMessage.Mensajes.map((message, index) => (
            <Grow
              key={message.ID}
              in={true}
              style={{ transformOrigin: "0 0 0" }}
              {...{ timeout: index * 100 }}
            >
              <TableRow
                sx={{
                  "&.MuiTableRow-root td": {
                    border: "none",
                  },
                  "&.MuiTableRow-root td:first-child": {
                    borderTopLeftRadius: 6,
                    borderBottomLeftRadius: 6,
                  },

                  "&.MuiTableRow-root td:last-child ": {
                    borderTopRightRadius: 6,
                    borderBottomRightRadius: 6,
                  },
                }}
              >
                <TableCell>{message.ID}</TableCell>
                <TableCell>{message.USUARIO}</TableCell>
                <TableCell>{message.FECHAINSERTADO}</TableCell>
                <TableCell>{message.MENSAJE}</TableCell>
                <TableCell>
                  <SwitchActiveMessage
                    messageId={message.ID}
                    statusMessage={message.ESTATUS}
                  />
                </TableCell>
                <TableCell>
                  <ButtonDeleteMessage messaggeID={message.ID}/>
                </TableCell>
              </TableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
      <PaginationMessage totalPages={dataListMessage.pt}/>
    </div>
  );
}
