import { createContext, useContext, useEffect, useReducer } from "react";
import {
  MenuCar,
  MenuCarCreate,
  MenuCarDetails,
  MenuCarUpdate,
  MenuChangelog,
  MenuCompanies,
  MenuCompaniesCreate,
  MenuCompaniesDetails,
  MenuCompaniesUpdate,
  MenuHome,
  MenuInvoices,
  MenuInvoicesCreate,
  MenuInvoicesDetails,
  MenuInvoicesOrderProduct,
  MenuInvoicesUpdate,
  MenuLocation,
  MenuLocationCreate,
  MenuLocationDetails,
  MenuLocationUpdate,
  MenuLog,
  MenuOrder,
  MenuOrderCreate,
  MenuOrderDetails,
  MenuOrderUpdate,
  MenuProduct,
  MenuProductCreate,
  MenuProductDetails,
  MenuProductUpdate,
  MenuProfiles,
  MenuReport,
  MenuReturn,
  MenuSetting,
  MenuSettingAccounts,
  MenuSettingCartype,
  MenuSettingIndustries,
  MenuSettingProductCategory,
  MenuSettingRoles,
  MenuSettingStatusOrder,
  MenuUser,
  MenuUserCreate,
  MenuUserDetails,
  MenuUserUpdate,
  MenuVendor,
  MenuVendorCreate,
  MenuVendorDetails,
  MenuVendorUpdate,
  type MenuModel,
} from "../router/router-menu";
import { useLocation } from "react-router-dom";

type ActionState = {
  type: "change";
  model: MenuModel;
};

const initialState: MenuModel = {
  id: 100,
  name: "",
  path: "",
  icon: null,
};

function reducer(state: MenuModel, action: ActionState) {
  switch (action.type) {
    case "change": {
      return action.model;
    }
    default:
      return state;
  }
}

const PathnameContext = createContext<{
  state: MenuModel;
  dispatch: React.Dispatch<ActionState>;
}>({
  state: initialState,
  dispatch: (_val: ActionState) => null,
});

export function useContextPathname() {
  const context = useContext(PathnameContext);
  return context;
}

export default function PathnameContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { pathname } = useLocation();

  useEffect(() => {
    checkMainmenu();
  }, [pathname]);

  const handleChange = (menu: MenuModel) => {
    dispatch({
      type: "change",
      model: menu,
    });
  };

  const checkMainmenu = () => {
    if (pathname === "/home" || pathname === MenuHome.path) {
      handleChange(MenuHome);
    } else if (pathname === MenuOrder.path) {
      handleChange(MenuOrder);
    } else if (pathname === MenuOrderCreate.path) {
      handleChange(MenuOrderCreate);
    } else if (pathname === MenuOrderUpdate.path) {
      handleChange(MenuOrderUpdate);
    } else if (pathname === MenuOrderDetails.path) {
      handleChange(MenuOrderDetails);
    } else if (pathname === MenuReturn.path) {
      handleChange(MenuReturn);
    } else if (pathname === MenuInvoices.path) {
      handleChange(MenuInvoices);
    } else if (pathname === MenuInvoicesCreate.path) {
      handleChange(MenuInvoicesCreate);
    } else if (pathname === MenuInvoicesUpdate.path) {
      handleChange(MenuInvoicesUpdate);
    } else if (pathname === MenuInvoicesDetails.path) {
      handleChange(MenuInvoicesDetails);
    } else if (pathname === MenuInvoicesOrderProduct.path) {
      handleChange(MenuInvoicesOrderProduct);
    } else if (pathname === MenuReport.path) {
      handleChange(MenuReport);
    } else if (pathname === MenuProduct.path) {
      handleChange(MenuProduct);
    } else if (pathname === MenuProductCreate.path) {
      handleChange(MenuProductCreate);
    } else if (pathname === MenuProductUpdate.path) {
      handleChange(MenuProductUpdate);
    } else if (pathname === MenuProductDetails.path) {
      handleChange(MenuProductDetails);
    } else if (pathname === MenuCar.path) {
      handleChange(MenuCar);
    } else if (pathname === MenuCarCreate.path) {
      handleChange(MenuCarCreate);
    } else if (pathname === MenuCarUpdate.path) {
      handleChange(MenuCarUpdate);
    } else if (pathname === MenuCarDetails.path) {
      handleChange(MenuCarDetails);
    } else if (pathname === MenuLocation.path) {
      handleChange(MenuLocation);
    } else if (pathname === MenuLocationCreate.path) {
      handleChange(MenuLocationCreate);
    } else if (pathname === MenuLocationUpdate.path) {
      handleChange(MenuLocationUpdate);
    } else if (pathname === MenuLocationDetails.path) {
      handleChange(MenuLocationDetails);
    } else if (pathname === MenuVendor.path) {
      handleChange(MenuVendor);
    } else if (pathname === MenuVendorCreate.path) {
      handleChange(MenuVendorCreate);
    } else if (pathname === MenuVendorUpdate.path) {
      handleChange(MenuVendorUpdate);
    } else if (pathname === MenuVendorDetails.path) {
      handleChange(MenuVendorDetails);
    } else if (pathname === MenuCompanies.path) {
      handleChange(MenuCompanies);
    } else if (pathname === MenuCompaniesCreate.path) {
      handleChange(MenuCompaniesCreate);
    } else if (pathname === MenuCompaniesUpdate.path) {
      handleChange(MenuCompaniesUpdate);
    } else if (pathname === MenuCompaniesDetails.path) {
      handleChange(MenuCompaniesDetails);
    } else if (pathname === MenuUser.path) {
      handleChange(MenuUser);
    } else if (pathname === MenuUserCreate.path) {
      handleChange(MenuUserCreate);
    } else if (pathname === MenuUserUpdate.path) {
      handleChange(MenuUserUpdate);
    } else if (pathname === MenuUserDetails.path) {
      handleChange(MenuUserDetails);
    } else if (pathname === MenuSetting.path) {
      handleChange(MenuSetting);
    } else if (pathname === MenuSettingProductCategory.path) {
      handleChange(MenuSettingProductCategory);
    } else if (pathname === MenuSettingCartype.path) {
      handleChange(MenuSettingCartype);
    } else if (pathname === MenuSettingIndustries.path) {
      handleChange(MenuSettingIndustries);
    } else if (pathname === MenuSettingStatusOrder.path) {
      handleChange(MenuSettingStatusOrder);
    } else if (pathname === MenuSettingRoles.path) {
      handleChange(MenuSettingRoles);
    } else if (pathname === MenuSettingAccounts.path) {
      handleChange(MenuSettingAccounts);
    } else if (pathname === MenuLog.path) {
      handleChange(MenuLog);
    } else if (pathname === MenuChangelog.path) {
      handleChange(MenuChangelog);
    } else if (pathname === MenuProfiles.path) {
      handleChange(MenuProfiles);
    } else {
      handleChange(initialState);
    }
  };

  return (
    <PathnameContext.Provider value={{ state, dispatch }}>
      {children}
    </PathnameContext.Provider>
  );
}
