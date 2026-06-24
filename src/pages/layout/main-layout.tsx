import Sidebar from "./sidebar";
import ThemeContextProvider from "../../context/theme-context-provider";
import { AppFrame, MyBody } from "../../components/custom-css";
import { CssBaseline } from "@mui/material";
import ToggleDrawer from "../../components/toggle-drawer";
import MainContent from "./main-content";
import PathnameContextProvider from "../../context/pathname-context-provider";
import DrawerContextProvider from "../../context/drawer-context-provider";

export default function MainLayout() {
  return (
    <ThemeContextProvider>
      <MyBody>
        <CssBaseline enableColorScheme />
        <PathnameContextProvider>
          <DrawerContextProvider>
            <AppFrame>
              <Sidebar />
              <ToggleDrawer />
              <MainContent />
            </AppFrame>
          </DrawerContextProvider>
        </PathnameContextProvider>
      </MyBody>
    </ThemeContextProvider>
  );
}
