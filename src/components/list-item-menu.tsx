import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

export default function ListItemMenu({
  icon,
  title,
  path = "",
  selected = false,
  onClick,
}: {
  icon?: React.ReactNode | undefined;
  title: string;
  path?: string | undefined;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <ListItemButton
      component={Link}
      selected={selected}
      to={path}
      onClick={onClick}
      sx={{ p: 0.1, my: 0.2, mx: 1.5 }}
    >
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText primary={title} />
    </ListItemButton>
  );
}
