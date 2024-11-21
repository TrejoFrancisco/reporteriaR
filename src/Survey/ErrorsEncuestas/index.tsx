import PublicIcon from "@mui/icons-material/Public";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
export const ErrorsEncuestas = () => {
  return (
    <>
      <h3 className="font-semibold text-xl mb-4">Errores en encuestas</h3>
      <div className="w-full bg-white rounded-md shadow-lg flex flex-wrap">
        <div className="w-1/2 border-r border-b py-10 px-5 flex flex-wrap justify-end gap-x-2">
          <PublicIcon fontSize="large" className="text-pink-500"/>
          <h2 className="w-2/3 text-2xl font-semibold">12,295</h2>
          <span className="w-2/3 text-gray-600">CDMX</span>
        </div>

        <div className="w-1/2 border-b py-10 px-5 flex flex-wrap justify-end gap-x-2">
          <PublicIcon fontSize="large" className="text-blue-500"/>
          <h2 className="w-2/3 text-2xl font-semibold">6,456</h2>
          <span className="w-2/3 text-gray-600">MTY</span>
        </div>
        <div className="w-1/2 border-r py-10 px-5 flex flex-wrap justify-end gap-x-2">
          <CheckCircleOutlineIcon fontSize="large" className="text-green-500"/>
          <h2 className="w-2/3 text-2xl font-semibold">10,456</h2>
          <span className="w-2/3 text-gray-600">Completadas</span>
        </div>
        <div className="w-1/2 py-10 px-5 flex flex-wrap justify-end gap-x-2">
          <ErrorOutlineIcon fontSize="large" className="text-yellow-500"/>
          <h2 className="w-2/3 text-2xl font-semibold">3,278</h2>
          <span className="w-2/3 text-gray-600">Incompletas</span>
        </div>
      </div>
    </>
  );
};
