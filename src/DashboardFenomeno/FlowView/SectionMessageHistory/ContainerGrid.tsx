import { MensajesData, PropsContainerGrid } from "./interfaces";
import { getServerSession } from "next-auth";
import { getDataNaturalPhonomenon } from "@/src/services/api/phenomenon";
import { authOptions } from "@/src/lib/authOptions";
import { SwitchActiveMessage } from "./SwitchActiveMessage";
import { ButtonDeleteMessage } from "./ButtonDeleteMessage";
import clsx from "clsx";

export const ContainerGrid = async ({
  order,
  pageNumber,
}: PropsContainerGrid) => {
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

  return (
    <div className="w-full h-auto flex justify-evenly flex-wrap gap-y-4 md:hidden MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3">
      {dataListMessage?.Mensajes.map((message) => (
        <div
          className={clsx(
            "w-full rounded-md border min-w-52 max-w-64 py-5 px-7 flex flex-wrap justify-between gap-2 bg-white",
            {
              "border-[#5BA0C3] shadow-[#4479B4]/75": message.ESTATUS,
              "shadow-md": !message.ESTATUS,
            }
          )}
          key={message.ID}
        >
          <h3 className="text-sm mt-1 w-1/2 text-black">
            {message.ESTATUS ? "Activo" : "Inactivo"}
          </h3>
          <SwitchActiveMessage
            messageId={message.ID}
            statusMessage={message.ESTATUS}
          />
          <div className="w-full font-semibold text-[#5BA0C3]">
            {message.MENSAJE}
          </div>
          <span className="w-full text-gray-400">{message.FECHAINSERTADO}</span>
          <h3
            className="font-semibold text-gray-400 text-lg w-full"
            color={"rgb(175, 177, 178)"}
          >
            {message.USUARIO}
          </h3>
          <ButtonDeleteMessage messaggeID={message.ID} />
        </div>
      ))}
    </div>
  );
};
