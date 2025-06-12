import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PortraitIcon from "@mui/icons-material/Portrait";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FormHelperText from "@mui/material/FormHelperText";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

import { ModalFormProps } from "../interfaces";
import {
  Box,
  ButtonPrimary,
  ButtonSeconady,
  Container,
  FormControlGeneral,
  Text,
} from "@/src/styles";
import { Controller, useForm } from "react-hook-form";

export const ModalReportForm = ({
  openModal,
  setOpenModal,
}: ModalFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const {
    handleSubmit,
    watch,
    control,
    setError,
    formState: { errors },
  } = useForm({});

  const typeRol = [
    { id: "1", Title: "1" },
    { id: "2", Title: "2" },
    { id: "3", Title: "3" },
    { id: "4", Title: "4" },
  ];

  return (
    <Modal
      open={openModal}
      style={{
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
      }}
    >
      <div className="w-full h-5/6 bg-white rounded-3xl flex flex-col p-6 max-w-xl justify-between max-h-[600px] items-center">
        <Text
          fontWeight="600"
          fontSize="1.5rem"
          height="60px"
          width="100%"
          textAlign="start"
          color="rgb(91, 160, 195)"
        >
          Agrega un nuevo reporte
        </Text>

        <FormControlGeneral variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-name">
            Nombre de reporte
          </InputLabel>
          <OutlinedInput
            id="outlined-adornment-name"
            type="text"
            endAdornment={
              <InputAdornment position="end">
                <PortraitIcon />
              </InputAdornment>
            }
            label="Nombre de reporte"
          />
        </FormControlGeneral>

        <FormControlGeneral variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-user">Usuario</InputLabel>
          <OutlinedInput
            id="outlined-adornment-user"
            type="text"
            endAdornment={
              <InputAdornment position="end">
                <AccountCircleIcon />
              </InputAdornment>
            }
            label="Usuario"
          />
        </FormControlGeneral>

        <Controller
          control={control}
          name="typeDate"
          render={({ field }) => (
            <FormControlGeneral fullWidth>
              <InputLabel id="demo-simple-select-error-label">
                Seleccione el rol
              </InputLabel>
              <Select
                labelId="demo-simple-select-error-label"
                id="demo-simple-select-error"
                label="Seleccione el rol"
                value={field.value}
                onChange={(e) => {
                  field.onChange(e.target.value);
                }}
                onBlur={field.onBlur}
                name={field.name}
              >
                {typeRol.map((rol) => (
                  <MenuItem value={rol.id} key={rol.id}>
                    {rol.Title}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{}</FormHelperText>
            </FormControlGeneral>
          )}
        />

        <Controller
          control={control}
          name=""
          render={({ field }) => (
            <FormControlGeneral fullWidth>
              <InputLabel id="demo-simple-select-error-label">
                Seleccione el grupo
              </InputLabel>
              <Select
                labelId="demo-simple-select-error-label"
                id="demo-simple-select-error"
                label="Seleccione el grupo"
                value={field.value}
                onChange={(e) => {
                  field.onChange(e.target.value);
                }}
                onBlur={field.onBlur}
                name={field.name}
              >
                {typeRol.map((rol) => (
                  <MenuItem value={rol.id} key={rol.id}>
                    {rol.Title}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{}</FormHelperText>
            </FormControlGeneral>
          )}
        />

        <FormControlGeneral variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password">
            Contraseña
          </InputLabel>
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="start">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  edge="end"
                  style={{
                    right: -4,
                  }}
                >
                  {!showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Contraseña"
          />
        </FormControlGeneral>
        <FormControlGeneral variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password">
            Confirmar contraseña
          </InputLabel>
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                {!showPassword ? <VisibilityOff /> : <Visibility />}
              </InputAdornment>
            }
            label="Confirmar contraseña"
          />
        </FormControlGeneral>
        <Box
          height="auto"
          width="100%"
          gap="1rem"
          display="flex"
          justify="center"
          alignitems="center"
     
        >
          <ButtonSeconady
            variant="outlined"
            onClick={() => setOpenModal(false)}
          >
            Cancelar
          </ButtonSeconady>
          <ButtonPrimary variant="contained">Guardar cambios</ButtonPrimary>
        </Box>
      </div>
    </Modal>
  );
};
