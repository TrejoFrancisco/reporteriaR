import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import { ListUsers } from "@/src/Users";
import { Search } from "@/src/Search";
import { Suspense } from "react";
import TableSkeleton from "@/src/Skeleton";

export default async function Users({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", search = "" } = await searchParams;

  return (
    <div className="grid grid-rows-[auto_1fr] grid-cols-1 justify-center relative w-full h-full p-6">
      <div className="grid w-full grid-rows-3 h-64 place-items-center md:grid-rows-1 md:grid-cols-10 md:h-28 md:justify-items-start xl:h-20 mb-4">
        <CatchingPokemonIcon
          sx={{
            backgroundColor: "rgb(91, 160, 195, 0.2)",
            padding: 1,
            width: 70,
            height: 70,
            borderRadius: "6px",
            color: "rgb(91, 160, 195)",
          }}
        />
        <div className="flex flex-col items-center md:col-span-6 md:items-start content-start w-full">
          <h2 className="text-2xl font-bold">Usuarios</h2>

          <h3 className="text-rgb(114, 117, 120)">
            Se muestran todos los usuarios
          </h3>
        </div>
        <Search title="Buscar usuarios" />
      </div>

      <Suspense
        fallback={<TableSkeleton />}
        key={((search as string) + currentPage) as string}
      >
        <ListUsers
          pageNumber={currentPage as string}
          search={search as string}
        />
      </Suspense>
    </div>
  );
}
