import {
  Avatar,
  Box,
  Divider,
  List,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Fragment } from "react";
import { useDrawerContext } from "../../context/drawer-context-provider";
import { useContextPathname } from "../../context/pathname-context-provider";
import {
  MenuCar,
  MenuChangelog,
  MenuCompanies,
  MenuHome,
  MenuInvoices,
  MenuLocation,
  MenuLog,
  MenuOrder,
  MenuProduct,
  MenuReturn,
  MenuSetting,
  MenuUser,
  MenuVendor,
  type MenuModel,
} from "../../router/router-menu";
import ListItemMenu from "../../components/list-item-menu";
import {
  DrawerContainer,
  DrawerContainerSwipe,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuSwipe,
} from "../../components/custom-css";

function MyDivider({ padding = false }: { padding?: boolean }) {
  return (
    <Box sx={{ py: padding ? 1 : 0 }}>
      <Divider
        sx={[
          {
            borderWidth: "0px 0px 0.5px",
            borderColor: "rgb(226, 229, 233)",
          },
          (theme) =>
            theme.applyStyles("dark", {
              borderColor: "rgb(61, 69, 84)",
            }),
        ]}
      />
    </Box>
  );
}

function BrandApp() {
  return (
    <Avatar
      sx={{
        color: "#fff",
        bgcolor: "primary.main",
        width: 30,
        height: 30,
        fontSize: 12,
      }}
    >
      mK
    </Avatar>
  );
}

function NameApp() {
  return (
    <Typography
      fontWeight={600}
      fontSize={18}
      pl={1}
      className="drawer-header-title"
    >
      ayoKirim
    </Typography>
  );
}

function MenuListItem({ action }: { action: "drawer" | "swipe" }) {
  const { open, setOpen } = useDrawerContext();
  const { state, dispatch } = useContextPathname();

  const closeDrawer = (menu: MenuModel) => {
    if (action === "swipe") setOpen(!open);
    dispatch({
      type: "change",
      model: menu,
    });
  };

  return (
    <List component={"nav"}>
      <ListItemMenu
        key={MenuHome.id}
        title={MenuHome.name}
        icon={MenuHome.icon}
        path={MenuHome.path}
        selected={state.id === MenuHome.id}
        onClick={() => closeDrawer(MenuHome)}
      />
      <ListItemMenu
        key={MenuOrder.id}
        title={MenuOrder.name}
        icon={MenuOrder.icon}
        path={MenuOrder.path}
        selected={state.id === MenuOrder.id}
        onClick={() => closeDrawer(MenuOrder)}
      />
      <ListItemMenu
        key={MenuReturn.id}
        title={MenuReturn.name}
        icon={MenuReturn.icon}
        path={MenuReturn.path}
        selected={state.id === MenuReturn.id}
        onClick={() => closeDrawer(MenuReturn)}
      />
      <ListItemMenu
        key={MenuInvoices.id}
        title={MenuInvoices.name}
        icon={MenuInvoices.icon}
        path={MenuInvoices.path}
        selected={state.id === MenuInvoices.id}
        onClick={() => closeDrawer(MenuInvoices)}
      />
      <MyDivider padding />
      <ListItemMenu
        key={MenuProduct.id}
        title={MenuProduct.name}
        icon={MenuProduct.icon}
        path={MenuProduct.path}
        selected={state.id === MenuProduct.id}
        onClick={() => closeDrawer(MenuProduct)}
      />
      <ListItemMenu
        key={MenuCar.id}
        title={MenuCar.name}
        icon={MenuCar.icon}
        path={MenuCar.path}
        selected={state.id === MenuCar.id}
        onClick={() => closeDrawer(MenuCar)}
      />
      <ListItemMenu
        key={MenuLocation.id}
        title={MenuLocation.name}
        icon={MenuLocation.icon}
        path={MenuLocation.path}
        selected={state.id === MenuLocation.id}
        onClick={() => closeDrawer(MenuLocation)}
      />
      <ListItemMenu
        key={MenuVendor.id}
        title={MenuVendor.name}
        icon={MenuVendor.icon}
        path={MenuVendor.path}
        selected={state.id === MenuVendor.id}
        onClick={() => closeDrawer(MenuVendor)}
      />
      <ListItemMenu
        key={MenuCompanies.id}
        title={MenuCompanies.name}
        icon={MenuCompanies.icon}
        path={MenuCompanies.path}
        selected={state.id === MenuCompanies.id}
        onClick={() => closeDrawer(MenuCompanies)}
      />
      <MyDivider padding />
      <ListItemMenu
        key={MenuUser.id}
        title={MenuUser.name}
        icon={MenuUser.icon}
        path={MenuUser.path}
        selected={state.id === MenuUser.id}
        onClick={() => closeDrawer(MenuUser)}
      />
      <ListItemMenu
        key={MenuSetting.id}
        title={MenuSetting.name}
        icon={MenuSetting.icon}
        path={MenuSetting.path}
        selected={state.id === MenuSetting.id}
        onClick={() => closeDrawer(MenuSetting)}
      />
      <ListItemMenu
        key={MenuLog.id}
        title={MenuLog.name}
        icon={MenuLog.icon}
        path={MenuLog.path}
        selected={state.id === MenuLog.id}
        onClick={() => closeDrawer(MenuLog)}
      />
      <ListItemMenu
        key={MenuChangelog.id}
        title={MenuChangelog.name}
        icon={MenuChangelog.icon}
        path={MenuChangelog.path}
        selected={state.id === MenuChangelog.id}
        onClick={() => closeDrawer(MenuChangelog)}
      />
    </List>
  );
}

function MenuContent({ open }: { open: boolean }) {
  return (
    <Fragment>
      <DrawerHeader>
        <BrandApp />
        {open && <NameApp />}
        <Box flex={1} />
      </DrawerHeader>
      <DrawerMenu open={open}>
        <MenuListItem action="drawer" />
      </DrawerMenu>
    </Fragment>
  );
}

function MenuContentSwipe({ open }: { open: boolean }) {
  return (
    <Fragment>
      <Box
        sx={(theme) => ({
          display: "flex",
          alignItems: "center",
          px: 2,
          ...theme.mixins.toolbar,
        })}
      >
        <BrandApp />
        <NameApp />
      </Box>
      <DrawerMenuSwipe open={open}>
        <MenuListItem action="swipe" />
      </DrawerMenuSwipe>
    </Fragment>
  );
}

export default function Sidebar() {
  const theme = useTheme();
  const smDown = useMediaQuery(theme.breakpoints.down("sm"));
  const smUp = useMediaQuery(theme.breakpoints.up("sm"));

  const { open, setOpen } = useDrawerContext();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Fragment>
      {smDown && (
        <DrawerContainerSwipe
          anchor="left"
          open={!open}
          onOpen={toggleDrawer}
          onClose={toggleDrawer}
        >
          <MenuContentSwipe open={open} />
        </DrawerContainerSwipe>
      )}

      {smUp && (
        <DrawerContainer variant="permanent" open={open}>
          <MenuContent open={open} />
        </DrawerContainer>
      )}
    </Fragment>
  );
}
