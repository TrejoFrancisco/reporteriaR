import Skeleton from "@mui/material/Skeleton";

export const SkeletonProtocolos = () => {
  return (
    <div className="w-full px-5 flex justify-evenly flex-wrap gap-5 MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3">
      <Skeleton
        variant="rectangular"
        width={288}
        height={124}
        animation="wave"
        sx={{ borderRadius: 2, marginTop: 10}}
      />

      <Skeleton
        variant="rectangular"
        width={288}
        height={124}
        animation="wave"
        sx={{ borderRadius: 2, marginTop: 10 }}
      />
      <Skeleton
        variant="rectangular"
        width={288}
        height={124}
        animation="wave"
        sx={{ borderRadius: 2, marginTop: 10 }}
      />
    </div>
  );
};
