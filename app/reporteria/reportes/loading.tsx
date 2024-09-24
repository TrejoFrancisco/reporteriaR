import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";

export default function LoadingSekeleton() {
  return (
    <div className="w-full h-full flex flex-wrap justify-evenly">
      <Skeleton
        variant="rectangular"
        className="w-11/12"
        height={128}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width={320}
        height={288}
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
    </div>
  );
}
