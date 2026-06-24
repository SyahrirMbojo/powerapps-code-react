import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Box, IconButton } from "@mui/material";
import { useDrawerContext } from "../context/drawer-context-provider";
import {
  backgroundDefaultDark,
  backgroundDefaultLight,
  borderColorDark,
  borderColorLight,
  boxShadowDark,
  boxShadowLight,
  drawerClose,
  drawerOpen,
} from "./custom-css";

export default function ToggleDrawer() {
  const { open, setOpen } = useDrawerContext();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Box
      sx={[
        (theme) => ({
          position: "fixed",
          left: open ? drawerOpen - 13 : drawerClose - 13,
          top: 20,
          backgroundImage: backgroundDefaultLight,
          display: {
            xs: "none",
            sm: "flex",
          },
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1200,
          borderRadius: 30,
          transition: theme.transitions.create(["left"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          [theme.breakpoints.down("lg")]: {
            left: drawerClose - 13,
          },
        }),
        (theme) =>
          theme.applyStyles("dark", {
            backgroundImage: backgroundDefaultDark,
          }),
      ]}
    >
      <IconButton
        onClick={toggleDrawer}
        size="small"
        sx={[
          () => ({
            width: 25,
            height: 25,
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: borderColorLight,
            borderImage: "initial",
            boxShadow: boxShadowLight,
          }),
          (theme) =>
            theme.applyStyles("dark", {
              borderColor: borderColorDark,
              boxShadow: boxShadowDark,
            }),
        ]}
      >
        {open ? (
          <ChevronLeftRoundedIcon sx={{ color: "grey" }} />
        ) : (
          <ChevronRightRoundedIcon sx={{ color: "grey" }} />
        )}
      </IconButton>
    </Box>
  );
}
