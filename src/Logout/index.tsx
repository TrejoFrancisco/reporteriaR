"use client";

import { CircularProgress } from "@mui/material";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { useEffect } from "react";

export const Logout = () => {
    
  useEffect(() => {
    const timer = setTimeout(() => {
      signOut({ callbackUrl: "/login" });
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-CompanyReto bg-cover bg-center bg-no-repeat">
      <div className="bg-white bg-opacity-90 flex flex-col p-8 rounded-lg shadow-lg w-full max-w-md items-center content-center">
        <div className="flex justify-center mb-8">
          <Image
            src={"/logoRetoOficial.png"}
            alt="RETO Logo"
            width={200}
            height={110}
          />
        </div>
        <h2 className="text-2xl font-bold text-center text-[#002077] mb-4">
          Sesión expirada
        </h2>
        <span className="text-slate-500 w-full text-center ">
          Tu token ha expirado. Vuelva a iniciar sesión
        </span>
        <div className="flex h-10 items-center w-full justify-center gap-2">
          <CircularProgress size={20} /> Redirigiendo...
        </div>
      </div>
    </div>
  );
};
