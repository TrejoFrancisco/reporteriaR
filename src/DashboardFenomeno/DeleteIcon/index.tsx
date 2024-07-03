import IconButton from "@mui/material/IconButton";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { PropsDeleteIcon } from "./interfaces";

export const DeleteIcon = ({onClickDelete}: PropsDeleteIcon) => {
  return (
    <IconButton
      aria-label="toggle delete"
      onClick={onClickDelete}
      edge="end"
      sx={{
        backgroundColor: "rgba(241, 57, 59, 0.1)",
        color: "rgb(241, 57, 59)",
        borderRadius: "6px",
        width: 40,
        height: 40,
        margin: 0,
        ":hover": {
          scale: "1.1",
          backgroundColor: "rgb(241, 57, 59)",
          color: "#000",
        },
      }}
    >
      <DeleteOutlineIcon />
    </IconButton>
  );
};
