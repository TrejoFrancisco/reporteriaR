import Skeleton from "@mui/material/Skeleton";

export const SkeletonAutomation = () => {
  return (
    <>
      {" "}
      <div className="w-full h-auto flex py-2 rounded-md bg-white flex-col mt-5 shadow-md">
        <div className="w-full flex justify-between p-5 border-b border-b-gray-200 font-medium">
          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{ width: "25%", borderRadius: 2, height: "28px" }}
          />
          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{ width: "8%", borderRadius: 2 }}
          />
        </div>
        <div className="flex flex-wrap w-full justify-evenly gap-y-4 p-4">
          <div className="w-full max-w-56 flex justify-between flex-col gap-2">
            <Skeleton
              variant="rectangular"
              animation="wave"
              sx={{ width: 200, borderRadius: 2, height: "76px" }}
            />
          </div>
          <div className="w-full max-w-56 flex justify-between flex-col gap-2">
            <Skeleton
              variant="rectangular"
              animation="wave"
              sx={{ width: 200, borderRadius: 2, height: "76px" }}
            />
          </div>
        </div>
      </div>
      <div className="w-full h-auto flex py-2 rounded-md bg-white flex-col mt-5 shadow-md">
      <div className="w-full flex justify-between p-5 border-b border-b-gray-200 font-medium">
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "25%", borderRadius: 2, height: "28px" }}
        />
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "8%", borderRadius: 2 }}
        />
      </div>
      <div className="flex flex-wrap w-full justify-evenly gap-y-4 p-4">
        <div className="w-full max-w-56 flex justify-between flex-col gap-2">
          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{ width: 200, borderRadius: 2, height: "76px" }}
          />
        </div>
        <div className="w-full max-w-56 flex justify-between flex-col gap-2">
          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{ width: 200, borderRadius: 2, height: "76px" }}
          />
        </div>
      </div>
    </div>
    </>
  );
};
