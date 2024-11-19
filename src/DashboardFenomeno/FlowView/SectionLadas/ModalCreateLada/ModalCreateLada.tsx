import Modal from "@mui/material/Modal";
import { InputText } from "@/src/Input/Text/InputText";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useEffect, useState } from "react";
import { createLada, getCars } from "@/src/services/api/phenomenon";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";
import { ladaSchema } from "./validations";
import { CarInfomation, FormLada, PropsModal } from "./interfaces";
import { InfoResponseCreateLada } from "../interfaces";
import { InputSelect } from "@/src/Input/Select/InputSelect";

export const ModalCreateLada = ({ openModal, setOpenaModal }: PropsModal) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [dataCar, setDataCar] = useState<CarInfomation[]>([]);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseCreateLada>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormLada>({
    resolver: yupResolver(ladaSchema),
  });

  const onSubmit: SubmitHandler<FormLada> = async (data) => {
    console.log(data);

    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Creando lada...",
    });
    const responseNextAuth = await createLada(
      session?.user.access_token as string,
      data
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo crear la lada",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    setOpenaModal(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Lada creado correctamente",
      typeIcon: "success",
      timeMessage: end - start,
    });
    router.refresh();
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setLoadingAlert(false);
  };

  const getListCar = async () => {
    const response = await getCars(session?.user.access_token as string);
    if (response) {
      setDataCar(response.data.Cars);
    }
  };

  useEffect(() => {
    getListCar();
  }, [session?.user.access_token]);

  return (
    <>
      <Modal
        open={openModal}
        style={{
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        }}
      >
        <form
          className="w-11/12 flex gap-4 bg-white rounded-3xl p-6 max-w-xl justify-evenly flex-wrap"
          onSubmit={handleSubmit(onSubmit)}
        >
          <h2 className="text-xl w-full font-semibold h-14 text-[#5ba0c3]">
            Agrega una nueva Lada
          </h2>
          <div className="flex flex-col gap-2 w-full">
            <label className="w-full text-sm">Lada</label>
            <InputText
              type="text"
              placeholder="Ingresa la lada"
              id="add-lada"
              {...register("lada")}
              errorMessage={errors.lada?.message}
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="w-full text-sm">CAR</label>
            <Controller
              control={control}
              name="car"
              render={({ field }) => (
                <InputSelect
                  errorMessage={errors.car?.message}
                  {...field}
                  options={dataCar.map((car) => ({
                    value: car.ID,
                    label: car.NOMBRECAR,
                  }))}
                />
              )}
            />
          </div>

          <ButtonSecondary
            text="Cancelar"
            width="40%"
            onClick={() => {
              setOpenaModal(false);
              reset();
            }}
          />
          <ButtonPrimary text="Guardar" width="40%" type="submit" />
        </form>
      </Modal>
      <AlertDialog
        open={loadingAlert}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        timeMessage={infoResponseUpdateUser.timeMessage}
      />
    </>
  );
};
