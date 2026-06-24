import MenuOpenRoundedIcon from "@mui/icons-material/MenuOpenRounded";
import { Badge, Box, IconButton, Stack, Toolbar } from "@mui/material";
import { useDrawerContext } from "../../context/drawer-context-provider";
import { useContextPathname } from "../../context/pathname-context-provider";
import { MyAppBar, TitleNavbar } from "../../components/custom-css";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import MenuProfile from "./menu-profile";

export default function Navbar({ scroll }: { scroll?: boolean }) {
  const { open, setOpen } = useDrawerContext();
  const { state } = useContextPathname();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <MyAppBar elevation={0} open={open}>
      <Toolbar
        sx={{
          background: "transparent",
          backdropFilter: "blur(7px)",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          useFlexGap
          flexWrap="nowrap"
          width="100%"
        >
          <IconButton
            onClick={toggleDrawer}
            sx={(theme) => ({
              display: "none",
              width: 40,
              height: 40,
              [theme.breakpoints.down("sm")]: {
                display: "block",
              },
            })}
          >
            <MenuOpenRoundedIcon />
          </IconButton>
          <TitleNavbar scroll={scroll!} variant="h5">
            {state.name}
          </TitleNavbar>
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction="row" spacing={1}>
            {/* <SettingsApps /> */}
            <IconButton>
              <Badge badgeContent={10} color="secondary">
                <NotificationsRoundedIcon />
              </Badge>
            </IconButton>
            <Box width={5} />
            <MenuProfile />
          </Stack>
        </Stack>
      </Toolbar>
    </MyAppBar>
  );
}
