import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";

export default function LoadingSekeleton() {
  return (
    <div className="w-full h-full flex flex-wrap justify-evenly gap-y-4 p-6 lg:items-start">
      <Skeleton
        variant="rectangular"
        className="w-full"
        height={128}
        animation="wave"
        sx={{ height: 128, borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        animation="wave"
        sx={{
          width: { xs: 320, lg: "100%" },
          borderRadius: 2,
          height: { xs: 288, lg: 80 },
        }}
      />
      <Skeleton
        variant="rectangular"
        animation="wave"
        sx={{
          borderRadius: 2,
          height: { xs: 288, lg: 380 },
          width: { xs: 320, lg: "100%" },
        }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2, display: { lg: "none" } }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2, display: { lg: "none" } }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2, display: { lg: "none" } }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2, display: { lg: "none" } }}
      />
    </div>
  );
}
