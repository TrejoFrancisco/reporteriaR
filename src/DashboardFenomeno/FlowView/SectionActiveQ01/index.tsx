import clsx from "clsx";
import { getQ01 } from "@/src/services/api/phenomenon";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { dataResponseQ01 } from "./interfaces";
import { SwitchActiveQ01 } from "./SwitchActiveQ01";

export const SectionActiveQ01 = async () => {
  const data = await getServerSession(authOptions);

  const dataQ01: dataResponseQ01 = await getQ01(
    data?.user.access_token as string
  );


  if (!dataQ01) {
    return (
      <>
        <h2 className="text-2xl font-semibold py-5 ">Flujos alternos</h2>
        <span className="w-full h-32 flex justify-center items-center bg-slate-200 rounded-lg">
          Hubo un error. Inténtelo de nuevo.
        </span>
      </>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-semibold py-5 mt-5">Q01 activo</h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {dataQ01.data.map((q01, index) => (
          <div
            key={q01.ID}
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-t-2": index === dataQ01.data.length - 1,
              }
            )}
          >
            <label className="font-semibold">{q01.MENSAJE}</label>
            <SwitchActiveQ01
              id={q01.ID}
              name={q01.MENSAJE}
              status={q01.ESTATUS}
            />
          </div>
        ))}
      </div>
    </>
  );
};
