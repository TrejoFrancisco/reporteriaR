
import { Suspense } from "react";
import { ContainerGrid } from "./ContainerGrid";
import MessageHistoryTable from "./MessageHistoryTable";
import { SectionButtons } from "./SectionButtons";
import { Sekeleton } from "@/src/Skeleton";

export const SectionMessageHistory = ({currenPage, order}: {currenPage: string, order: string}) => {

  // const { data: session } = useSession();
  // const [loadingAlert, setLoadingAlert] = useState(false);
  // const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
  //   useState<InfoResponseCreateMessage>({
  //     typeIcon: null,
  //     message: null,
  //     timeMessage: 0,
  //   });
  // const [openModalConfirm, setOpenModalConfirm] = useState({
  //   status: false,
  //   messageId: 0,
  // });
  // const [loading, setLoading] = useState(true);
  // const [paramsToGetData, setParamsToGetData] = useState({
  //   PageNumber: 1,
  //   RowsPerPage: 10,
  //   Order: 1,
  // });

  // const [dataMessages, setDataMessages] = useState<MensajesData | null>(null);

  // const getListMessages = async () => {
  //   setLoading(true);
  //   const response = await getDataNaturalPhonomenon(
  //     session?.user.access_token as string,
  //     paramsToGetData
  //   );
  //   if (response) {
  //     setDataMessages(response);
  //     setLoading(false);
  //   }
  //   setLoading(false);
  // };

  // useEffect(() => {
  //   if (session?.user.access_token) {
  //     getListMessages();
  //   }
  // }, [session?.user.access_token, paramsToGetData.PageNumber]);

  // const deleteMessage = async () => {
  //   setLoading(true);
  //   const response = await getDataNaturalPhonomenon(
  //     session?.user.access_token as string,
  //     paramsToGetData
  //   );
  //   if (response) {
  //     setDataMessages(response);
  //     setLoading(false);
  //   }
  //   setLoading(false);
  // };
  // const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
  //   setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  // };

  // const openModalConfirmDeleteMessage = (id: number, open: boolean) => {
  //   setOpenModalConfirm({ status: open, messageId: id });
  // };

  // const updateStatusMessage = async (
  //   idMessage: number,
  //   statusMessage: number
  // ) => {    
  //   const start = performance.now();
  //   setLoadingAlert(true);
  //   setInfoResponseUpdateUser({
  //     ...infoResponseUpdateUser,
  //     typeIcon: "loading",
  //     message: "Actualizando mensaje...",
  //   });
  //   const responseNextAuth = await updateMessagePhonomenon(
  //     session?.user.access_token as string,
  //     { id: idMessage, estado: statusMessage}
  //   );

  //   if (!responseNextAuth) {
  //     const end = performance.now();
  //     setInfoResponseUpdateUser({
  //       ...infoResponseUpdateUser,
  //       message: "No se pudo actualizar el mensaje",
  //       typeIcon: "error",
  //       timeMessage: end - start,
  //     });
  //     return;
  //   }
  //   setOpenModalConfirm({ messageId: 0, status: false });
  //   const end = performance.now();
  //   setInfoResponseUpdateUser({
  //     ...infoResponseUpdateUser,
  //     message: "Mensaje actualizado correctamente",
  //     typeIcon: "success",
  //     timeMessage: end - start,
  //   });
  //   const response = await getDataNaturalPhonomenon(
  //     session?.user.access_token as string,
  //     paramsToGetData
  //   );
  //   setDataMessages(response);
  // };

  // const handleClose = (
  //   event: React.SyntheticEvent | Event,
  //   reason?: string
  // ) => {
  //   if (reason === "clickaway") {
  //     return;
  //   }
  //   setLoadingAlert(false);
  // };

  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex items-end justify-between">
        <h2 className="text-2xl font-semibold w-3/5" >
          Historico de mensajes
        </h2>
        <SectionButtons />
      </div>
      
      <Suspense fallback={<Sekeleton />}>
        <ContainerGrid order={order} pageNumber={currenPage} />
        <MessageHistoryTable order={order} pageNumber={currenPage} />
      </Suspense>

      {/* <ModalConfirmDelete
        openModalConfirm={openModalConfirm}
        setOpenModalConfirm={setOpenModalConfirm}
        text="¿Desea eliminar el mensaje?"
        updateListMessage={getListMessages}
      /> */}
      {/* <AlertDialog
        open={loadingAlert}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        timeMessage={infoResponseUpdateUser.timeMessage}
      /> */}
    </div>
  );
};
