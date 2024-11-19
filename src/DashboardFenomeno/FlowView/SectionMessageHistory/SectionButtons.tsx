"use client";

import { useState } from "react";
import { DropDownMenu } from "@/src/DropDownMenu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { ModalCreateMessage } from "../../Modal/CreateMessage";

export const SectionButtons = () => {
  const [openModal, setOpenaModal] = useState(false);

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const order = Number(searchParams.get("order"));

  const handleChange = ({ id, label }: { id: number; label: string }) => {
    const params = new URLSearchParams(searchParams);
    params.set("order", id.toString());
    replace(`${pathname}?${params.toString()}`);
    return;
  };
  
  return (
    <>
      <DropDownMenu
        text={
          <>
            <p className="hidden m-0 md:flex">Ordenar por</p>
            <KeyboardArrowDownIcon
              sx={{
                display: { xs: "none", md: "flex" },
              }}
            />
            <ImportExportIcon
              sx={{
                display: { xs: "flex", md: "none" },
              }}
            />
          </>
        }
        itemSelected={order}
        selectItem={handleChange}
        items={[
          { id: 0, label: "Fecha ascendente" },
          { id: 1, label: "Fecha descendente" },
        ]}
      />
      <ButtonPrimary
        text={
          <>
            <AddCircleOutlineIcon />
            <p className="text-white hidden md:block">Crear nuevo mensaje</p>
          </>
        }
        onClick={() => setOpenaModal(true)}
      />

      <ModalCreateMessage
        openModal={openModal}
        setOpenaModal={setOpenaModal}
      />
    </>
  );
};
