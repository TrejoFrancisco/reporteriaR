import React from "react";
import { ButtonSecondary } from "../Button/Secondary/ButtonSecondary";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { PropsDropDownMenu } from "./interfaces";

export const DropDownMenu = ({
  text,
  itemSelected,
  items,
  selectItem,
  ...rest
}: PropsDropDownMenu) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <ButtonSecondary
        {...rest}
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        text={text}
      />
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        {items.map((item) => (
          <MenuItem
            selected={item.id === itemSelected}
            key={item.id}
            onClick={() => {
              selectItem(item);
              handleClose();
            }}
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
