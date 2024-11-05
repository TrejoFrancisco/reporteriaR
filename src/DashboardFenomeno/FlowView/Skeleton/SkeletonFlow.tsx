import Skeleton from "@mui/material/Skeleton";

export const SkeletonFlow = () => {
  return (
    <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col mt-12">
      <div className="w-full h-auto flex justify-between items-center p-4">
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "25%", borderRadius: 2 }}
        />
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "8%", borderRadius: 2 }}
        />
      </div>
      <div className="w-full h-auto flex justify-between items-center p-4 border-t-2">
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "20%", borderRadius: 2 }}
        />
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "8%", borderRadius: 2 }}
        />
      </div>
    </div>
  );
};
