import clsx from "clsx";
import { AutomData } from "../interfaces";
import { SwitchActiveAutomation } from "../SwitchActiveAutomation";
import { FormEdit } from "./FormEdit";

export const SectionProtocolo = ({
  Activo,
  ID,
  TITULO,
  MAXCONTINGENCIA,
  MAXCONTINUIDAD,
  MINCONTINGENCIA,
  MINCONTINUIDAD,
}: AutomData) => {
  return (
    <div
      className={clsx(
        "w-full h-auto flex py-2 rounded-md  bg-white flex-col mt-5",
        {
          "shadow-lg shadow-[#4479B4]/50": Activo === 1,
          "shadow-md": Activo === 0,
        }
      )}
    >
      <div className="w-full flex justify-between p-5 border-b border-b-gray-200 font-medium">
        <h3
          className={clsx("text-lg ", {
            "text-[#4479B4]": Activo === 1,
            "text-gray-400": Activo === 0,
          })}
        >
          {TITULO}
        </h3>

        <label>
          {Activo === 1 ? "Activo" : "Descativado"}
          <SwitchActiveAutomation id={ID} status={Activo} />
        </label>
      </div>
      {MAXCONTINGENCIA &&
        MAXCONTINUIDAD &&
        MINCONTINGENCIA &&
        MINCONTINUIDAD && (
          <FormEdit
            PIMAXCONTINGENCIA={MAXCONTINGENCIA}
            PIMAXCONTINUIDAD={MAXCONTINUIDAD}
            PIMINCONTINGENCIA={MINCONTINGENCIA}
            PIMINCONTINUIDAD={MINCONTINUIDAD}
            PIIDAUTOMATIZACION={ID}
          />
        )}
    </div>
  );
};
