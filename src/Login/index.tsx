import Image from "next/image";
import LogoReto from "/public/logoRetoOficial.png";
import { SectionForm } from "./SectionForm";
import Link from "next/link";
import { authOptions } from "@/src/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function LoginAdmin() {
  const data = await getServerSession(authOptions);

  if(data?.user.access_token){
    redirect("/reporteria/reportes?currentPage=1")
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-CompanyReto bg-cover bg-center bg-no-repeat">
      <div className="bg-white bg-opacity-90 p-8 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Image src={LogoReto} alt="RETO Logo" className="h-16 w-auto" />
        </div>
        <h2 className="text-2xl font-bold text-center text-[#002077] mb-6">
          Bienvenido a Orion
        </h2>
        <SectionForm />
        <div className="mt-4 text-center">
          <Link href="#" className="text-sm text-[#4479B4] hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </div>
    </div>
  );
}
