import { SwitchGeneral } from "@/src/styles";
import { FormEdit } from "./FormEdit";
import clsx from "clsx";

export const SectionIVR = () => {
  const dataAutomatizacion = [
    {
      id: 1,
      name: "Sin Automatizacion",
      fecha: "2024-02-08 16:05:27.837",
      activo: true,
    },
    {
      id: 2,
      fecha: "2024-02-08 16:05:27.877",
      name: "Automatizado",
      activo: true,
    },
  ];
  return (
    <>
      <h2 className="text-2xl font-semibold">IVR</h2>
      <div className="grid w-full grid-cols-1 gap-6 h-auto md:grid-cols-2">
        <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
          <h3 className="w-full text-lg text-gray-400 p-5 border-b border-b-gray-200">
            Ingresa Valores Automatización IVR
          </h3>
          <FormEdit  minValue={0} maxValue={20}/>
        </div>
        <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
          <h3 className="w-full text-lg text-gray-400 p-5 border-b border-b-gray-200">
            Active o desactive la automatización IVR
          </h3>

          {dataAutomatizacion.map((automatizacion, index) => (
            <div
              className={clsx(
                "w-full h-auto flex justify-between items-center p-4",
                {
                  "border-b border-b-gray-200":
                    index !== dataAutomatizacion.length - 1,
                }
              )}
              key={automatizacion.id}
            >
              <div className="h-12 flex flex-col justify-between">
                <label className="font-semibold">{automatizacion.name}</label>
                <label className="text-sm text-gray-400" >
                  {automatizacion.fecha}
                </label>
              </div>
              <SwitchGeneral checked={automatizacion.activo} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
