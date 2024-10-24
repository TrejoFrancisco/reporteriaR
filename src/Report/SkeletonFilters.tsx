import Skeleton from "@mui/material/Skeleton";

export const SkeletonFilters = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center w-full">
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={40}
        animation="wave"
        sx={{ borderRadius: 2, width: "100%" }}
      />

      <Skeleton
        variant="rectangular"
        className="w-full"
        height={40}
        animation="wave"
        sx={{ borderRadius: 2, width: "100%" }}
      />
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={40}
        animation="wave"
        sx={{ borderRadius: 2, width: "100%" }}
      />
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={40}
        animation="wave"
        sx={{ borderRadius: 2, width: "100%" }}
      />
    </div>
  );
};
