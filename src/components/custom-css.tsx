import {
  AppBar,
  Menu,
  Stack,
  styled,
  SwipeableDrawer,
  TableRow,
  ToggleButtonGroup,
  toggleButtonGroupClasses,
  Typography,
} from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import MuiCard from "@mui/material/Card";
import type {} from "@mui/material/themeCssVarsAugmentation";

export const bgHeaderTabletLight = "rgb(249, 250, 251)";
export const bgHeaderTabletDark = "rgb(30, 30, 31)";
export const backgroundDefaultLight =
  "radial-gradient(ellipse at 50% 50%, hsl(212, 61.90%, 91.80%), hsl(0, 0%, 100%))";
export const backgroundDefaultDark =
  "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))";
export const paperColorLight = "#fff";
export const paperColorDark = "#2a2b2e";
export const boxShadowLight = "0 1px 2px 0 rgb(0 0 0 / 0.05)";
export const boxShadowDark = "none";
export const borderColorLight = "rgb(226, 229, 233)";
export const borderColorDark = "rgb(44, 49, 58)";
export const drawerOpen = 250;
export const drawerClose = 75;

export const MyBody = styled("body")(({ theme }) => [
  {
    background: theme.palette.background.default,
    backgroundImage: backgroundDefaultLight,
  },
  theme.applyStyles("dark", {
    backgroundImage: backgroundDefaultDark,
  }),
]);

export const MyMain = styled("main")(() => ({
  width: "100%",
  overflowY: "auto",
  overflowX: "hidden",
  msOverflowStyle: "none",
  scrollbarWidth: "none",
  position: "relative",
  top: 0,
  bottom: 0,
}));

export const AppFrame = styled("div")(() => ({
  display: "flex",
  width: "100%",
}));

export const MyDivFixed = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => ({
  flexGrow: 1,
  width: "100%",
  position: "relative",
  marginLeft: drawerOpen,
  overflowY: "auto",
  overflowX: "hidden",
  msOverflowStyle: "none",
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  [theme.breakpoints.down("lg")]: {
    paddingLeft: theme.spacing(0),
    marginLeft: drawerClose,
  },
  [theme.breakpoints.down("sm")]: {
    paddingLeft: theme.spacing(0),
    marginLeft: 5,
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        marginLeft: drawerClose,
      },
    },
  ],
}));

export const MyDiv = styled("main")(({ theme }) => ({
  width: "100%",
  padding: "20px 30px 25px 30px",
  [theme.breakpoints.down("sm")]: {
    padding: "20px",
  },
}));

export const DrawerContainer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  "& .MuiDrawer-paper": {
    position: "fixed",
    height: "100%",
    overflow: "hidden",
    whiteSpace: "nowrap",
    background: "transparent",
    boxSizing: "border-box",
    borderRadius: 0,
    width: drawerOpen,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    [theme.breakpoints.down("lg")]: {
      width: drawerClose,
    },
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        "& .MuiDrawer-paper": {
          [theme.breakpoints.up("lg")]: {
            width: drawerClose,
          },
        },
      },
    },
  ],
}));

export const DrawerContainerSwipe = styled(SwipeableDrawer)(({ theme }) => [
  {
    "& .MuiDrawer-paper": {
      position: "fixed",
      overflow: "hidden",
      whiteSpace: "nowrap",
      borderRadius: 0,
      width: drawerOpen,
      backgroundImage: backgroundDefaultLight,
    },
  },
  theme.applyStyles("dark", {
    "& .MuiDrawer-paper": {
      backgroundImage: backgroundDefaultDark,
    },
  }),
]);

export const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingLeft: "20px",
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  [theme.breakpoints.down("lg")]: {
    "& .drawer-header-title": {
      display: "none",
    },
  },
}));

export const DrawerMenu = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => ({
  overflowY: "auto",
  overflowX: "hidden",
  msOverflowStyle: "none",
  "& .MuiListItemButton-root": {
    paddingLeft: 13,
    borderRadius: "10px",
    "&::before": {
      position: "absolute",
      left: -20,
      display: "inline-block",
      borderTop: `13px solid ${theme.palette.primary.main}`,
      borderLeft: `13px solid ${theme.palette.primary.main}`,
      borderBottom: `13px solid ${theme.palette.primary.main}`,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      content: '" "',
      transition: "0.5s",
      opacity: 0,
    },
  },
  "& .MuiListItemIcon-root": {
    minWidth: 0,
    marginRight: 16,
  },
  "& .MuiSvgIcon-root": {
    fontSize: 20,
  },
  "& .Mui-selected, & .Mui-focusVisible": {
    color: theme.palette.primary.main,
    "&::before": {
      opacity: 1,
    },
    "& .MuiListItemIcon-root": {
      color: theme.palette.primary.dark,
    },
  },
  [theme.breakpoints.down("lg")]: {
    "& .MuiListItemText-root": {
      opacity: 0,
    },
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        "& .MuiListItemText-root": {
          [theme.breakpoints.up("lg")]: {
            opacity: 0,
          },
        },
      },
    },
  ],
}));

export const DrawerMenuSwipe = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => ({
  overflowY: "auto",
  overflowX: "hidden",
  msOverflowStyle: "none",
  "& .MuiListItemButton-root": {
    paddingLeft: 13,
    borderRadius: "10px",
    "&::before": {
      position: "absolute",
      left: -20,
      display: "inline-block",
      borderTop: `13px solid ${theme.palette.primary.main}`,
      borderLeft: `13px solid ${theme.palette.primary.main}`,
      borderBottom: `13px solid ${theme.palette.primary.main}`,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      content: '" "',
      transition: "0.5s",
      opacity: 0,
    },
  },
  "& .MuiListItemIcon-root": {
    minWidth: 0,
    marginRight: 16,
  },
  "& .MuiSvgIcon-root": {
    fontSize: 20,
  },
  "& .Mui-selected, & .Mui-focusVisible": {
    color: theme.palette.primary.main,
    "&::before": {
      opacity: 1,
    },
    "& .MuiListItemIcon-root": {
      color: theme.palette.primary.dark,
    },
  },
}));

export const MyAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => [
  {
    background: "transparent",
    width: `calc(100% - ${drawerOpen}px)`,
    borderRadius: "0px",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    [theme.breakpoints.down("lg")]: {
      width: `calc(100% - ${drawerClose}px)`,
    },
    [theme.breakpoints.down("sm")]: {
      width: "100%",
    },
    variants: [
      {
        props: ({ open }) => !open,
        style: {
          width: `calc(100% - ${drawerClose}px)`,
        },
      },
    ],
  },
  theme.applyStyles("dark", {
    background: "transparent",
  }),
]);

export const TitleNavbar = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "scroll",
})<{ scroll: boolean }>(({ theme }) => ({
  paddingLeft: "10px",
  marginTop: "25px",
  opacity: 0,
  color: theme.palette.text.primary,
  fontWeight: 600,
  transition: theme.transitions.create(["opacity", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  variants: [
    {
      props: ({ scroll }) => scroll,
      style: {
        opacity: 1,
        marginTop: 0,
      },
    },
  ],
}));

export const SignInCard = styled(MuiCard)(({ theme }) => [
  {
    display: "flex",
    flexDirection: "column",
    alignSelf: "center",
    width: "100%",
    padding: theme.spacing(4),
    gap: theme.spacing(2),
    margin: "auto",
    [theme.breakpoints.up("sm")]: {
      maxWidth: "450px",
    },
    boxShadow:
      "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
  },
  theme.applyStyles("dark", {
    boxShadow:
      "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
  }),
]);

export const SignInContainer = styled(Stack)(({ theme }) => [
  {
    height: "calc((1 - var(--template-frame-height, 0)) * 100dvh)",
    minHeight: "100%",
    padding: theme.spacing(2),
    [theme.breakpoints.up("sm")]: {
      padding: theme.spacing(4),
    },
    backgroundImage: backgroundDefaultLight,
    backgroundRepeat: "no-repeat",
  },
  theme.applyStyles("dark", {
    backgroundImage: backgroundDefaultDark,
  }),
]);

export const TableRowHead = styled(TableRow)(({ theme }) => [
  {
    backgroundColor: bgHeaderTabletLight,
    ".MuiTableCell-root": {
      fontWeight: 600,
    },
    "& td, th": {
      borderBottomWidth: "0.5px",
      borderBottomStyle: "solid",
      borderTopWidth: "0.5px",
      borderTopStyle: "solid",
      borderTopColor: "rgb(229, 225, 225)",
    },
  },
  theme.applyStyles("dark", {
    backgroundColor: bgHeaderTabletDark,
    "& td, th": {
      borderTopColor: "rgb(84, 82, 82)",
    },
  }),
]);

export const TableRowBody = styled(TableRow)(() => [
  {
    "& td, th": {
      borderBottomWidth: "1px",
      borderBottomStyle: "dashed",
    },
  },
]);

export const TableRowHeadBasic = styled(TableRow)(({ theme }) => [
  {
    ".MuiTableCell-root": {
      fontWeight: 600,
    },
    "& td, th": {
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgb(229, 225, 225)",
    },
  },
  theme.applyStyles("dark", {
    "& td, th": {
      borderColor: "rgb(84, 82, 82)",
    },
  }),
]);

export const TableRowBodyBasic = styled(TableRow)(({ theme }) => [
  {
    "& td, th": {
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgb(229, 225, 225)",
    },
  },
  theme.applyStyles("dark", {
    "& td, th": {
      borderColor: "rgb(84, 82, 82)",
    },
  }),
]);

export const MyMenuProfile = styled(Menu)(({ theme }) => [
  {
    "& .MuiPaper-root": {
      backgroundImage: backgroundDefaultLight,
      overflow: "visible",
      marginTop: "45px",
      width: "220px",
      border: 0,
      "& .MuiAvatar-root": {
        width: "60px",
        height: "60px",
      },
      "& .MuiMenuItem-root": {
        borderRadius: "8px",
        margin: "4px 6px 4px 6px",
      },
    },
  },
  theme.applyStyles("dark", {
    "& .MuiPaper-root": {
      backgroundImage: backgroundDefaultDark,
    },
  }),
]);

export const StyledToggleButtonGroupTheme = styled(ToggleButtonGroup)(
  ({ theme }) => ({
    paddingTop: 1,
    paddingBottom: 2,
    display: "flex",
    flexWrap: "wrap",
    [`& .${toggleButtonGroupClasses.grouped}`]: [
      {
        margin: theme.spacing(0.5),
        border: 0,
        borderRadius: 8,
        padding: 5,
        background: "rgb(45, 45, 45, 1)",
        "&.Mui-selected": {
          border: `2px solid ${theme.palette.primary.main}`,
        },
      },
      theme.applyStyles("light", {
        background: "rgb(240, 247, 247, 1)",
      }),
    ],
  }),
);

export const StyledToggleButtonGroupThemeColor = styled(ToggleButtonGroup)(
  ({ theme }) => ({
    paddingTop: 1,
    paddingBottom: 2,
    display: "flex",
    flexWrap: "wrap",
    [`& .${toggleButtonGroupClasses.grouped}`]: {
      margin: theme.spacing(0.5),
      border: 0,
      borderRadius: 8,
      padding: 3,
      "&.Mui-selected": {
        border: `2px solid ${theme.palette.primary.main}`,
      },
    },
  }),
);

export const StyledTextPie = styled("text")(({ theme }) => ({
  fill: theme.palette.text.primary,
  textAnchor: "middle",
  dominantBaseline: "central",
  fontSize: 20,
}));
