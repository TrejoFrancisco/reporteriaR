import Skeleton from "@mui/material/Skeleton";

export const SkeletonReport = () => {
  return (
    <div className="w-full h-96 flex flex-wrap justify-evenly gap-y-4 px-6 lg:items-start ">
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={50}
        animation="wave"
        sx={{ height: 128, borderRadius: 2 }}
      />

      <Skeleton
        variant="rectangular"
        height={60}
        className="w-full"
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={60}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={60}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={60}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
    </div>
  );
};
