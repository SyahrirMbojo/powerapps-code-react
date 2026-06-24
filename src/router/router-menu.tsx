import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import ChangeHistoryOutlinedIcon from "@mui/icons-material/ChangeHistoryOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ShareLocationOutlinedIcon from "@mui/icons-material/ShareLocationOutlined";
import StoreOutlinedIcon from "@mui/icons-material/StoreOutlined";
import WorkHistoryOutlinedIcon from "@mui/icons-material/WorkHistoryOutlined";
import type { ReactNode } from "react";

export type MenuModel = {
  id: number;
  name: string;
  path: string;
  icon?: ReactNode;
};

export const MenuHome: MenuModel = {
  id: 1,
  name: "Home",
  path: "/",
  icon: <HomeOutlinedIcon />,
};

// Menu Order
const idMenuOrder = 2;
export const MenuOrder: MenuModel = {
  id: idMenuOrder,
  name: "Orders",
  path: "/orders",
  icon: <InboxOutlinedIcon />,
};

export const MenuOrderCreate: MenuModel = {
  id: idMenuOrder,
  name: "New Order",
  path: "/orders/create",
  icon: null,
};

export const MenuOrderUpdate: MenuModel = {
  id: idMenuOrder,
  name: "Edit Order",
  path: "/orders/update",
  icon: null,
};

export const MenuOrderDetails: MenuModel = {
  id: idMenuOrder,
  name: "Order Details",
  path: "/orders/details",
  icon: null,
};

export const MenuReturn: MenuModel = {
  id: 3,
  name: "Returns",
  path: "/returns",
  icon: <AssignmentReturnOutlinedIcon />,
};

export const MenuReport: MenuModel = {
  id: 4,
  name: "Reports",
  path: "/reports",
  icon: <AssessmentOutlinedIcon />,
};

// Menu Product
const idMenuProduct = 5;
export const MenuProduct: MenuModel = {
  id: idMenuProduct,
  name: "Products",
  path: "/products",
  icon: <CategoryOutlinedIcon />,
};

export const MenuProductCreate: MenuModel = {
  id: idMenuProduct,
  name: "New Product",
  path: "/products/create",
  icon: null,
};

export const MenuProductUpdate: MenuModel = {
  id: idMenuProduct,
  name: "Edit Product",
  path: "/products/update",
  icon: null,
};

export const MenuProductDetails: MenuModel = {
  id: idMenuProduct,
  name: "Product Details",
  path: "/products/details",
  icon: null,
};

// Menu Car
const idMenuCar = 6;
export const MenuCar: MenuModel = {
  id: idMenuCar,
  name: "Cars",
  path: "/cars",
  icon: <LocalShippingOutlinedIcon />,
};

export const MenuCarCreate: MenuModel = {
  id: idMenuCar,
  name: "New Car",
  path: "/cars/create",
  icon: null,
};

export const MenuCarUpdate: MenuModel = {
  id: idMenuCar,
  name: "Edit Car",
  path: "/cars/update",
  icon: null,
};

export const MenuCarDetails: MenuModel = {
  id: 6,
  name: "Car Details",
  path: "/cars/details",
  icon: null,
};

// Menu Location
const idMenuLocation = 7;
export const MenuLocation: MenuModel = {
  id: idMenuLocation,
  name: "Locations",
  path: "/locations",
  icon: <ShareLocationOutlinedIcon />,
};

export const MenuLocationCreate: MenuModel = {
  id: idMenuLocation,
  name: "New Location",
  path: "/locations/create",
  icon: null,
};

export const MenuLocationUpdate: MenuModel = {
  id: idMenuLocation,
  name: "Edit Location",
  path: "/locations/update",
  icon: null,
};

export const MenuLocationDetails: MenuModel = {
  id: idMenuLocation,
  name: "Location Details",
  path: "/locations/details",
  icon: null,
};

// Menu Vendor
const idMenuVendor = 8;
export const MenuVendor: MenuModel = {
  id: idMenuVendor,
  name: "Vendors",
  path: "/vendors",
  icon: <StoreOutlinedIcon />,
};

export const MenuVendorCreate: MenuModel = {
  id: idMenuVendor,
  name: "New Vendor",
  path: "/vendors/create",
  icon: null,
};

export const MenuVendorUpdate: MenuModel = {
  id: idMenuVendor,
  name: "Edit Vendor",
  path: "/vendors/update",
  icon: null,
};

export const MenuVendorDetails: MenuModel = {
  id: idMenuVendor,
  name: "Vendor Details",
  path: "/vendors/details",
  icon: null,
};

// Menu Companies
const idMenuCompany = 9;
export const MenuCompanies: MenuModel = {
  id: idMenuCompany,
  name: "Companies",
  path: "/companies",
  icon: <BusinessOutlinedIcon />,
};

export const MenuCompaniesCreate: MenuModel = {
  id: idMenuCompany,
  name: "New Company",
  path: "/companies/create",
  icon: null,
};

export const MenuCompaniesUpdate: MenuModel = {
  id: idMenuCompany,
  name: "Edit Company",
  path: "/companies/update",
  icon: null,
};

export const MenuCompaniesDetails: MenuModel = {
  id: idMenuCompany,
  name: "Company Details",
  path: "/companies/details",
  icon: null,
};

// Menu User
const idMenuUser = 10;
export const MenuUser: MenuModel = {
  id: idMenuUser,
  name: "Users",
  path: "/users",
  icon: <PeopleOutlinedIcon />,
};

export const MenuUserCreate: MenuModel = {
  id: idMenuUser,
  name: "New User",
  path: "/users/create",
  icon: null,
};

export const MenuUserUpdate: MenuModel = {
  id: idMenuUser,
  name: "Edit User",
  path: "/users/update",
  icon: null,
};

export const MenuUserDetails: MenuModel = {
  id: idMenuUser,
  name: "User Details",
  path: "/users/details",
  icon: null,
};

// Menu Settings
const idMenuSetting = 11;
export const MenuSetting: MenuModel = {
  id: idMenuSetting,
  name: "Settings",
  path: "/settings",
  icon: <SettingsOutlinedIcon />,
};

export const MenuSettingProductCategory: MenuModel = {
  id: idMenuSetting,
  name: "Product Category",
  path: "/settings/productcategory",
  icon: null,
};

export const MenuSettingCartype: MenuModel = {
  id: idMenuSetting,
  name: "Car Type",
  path: "/settings/cartype",
  icon: null,
};

export const MenuSettingIndustries: MenuModel = {
  id: idMenuSetting,
  name: "Industries",
  path: "/settings/industries",
  icon: null,
};

export const MenuSettingStatusOrder: MenuModel = {
  id: idMenuSetting,
  name: "Status Order",
  path: "/settings/statusorder",
  icon: null,
};

export const MenuSettingRoles: MenuModel = {
  id: idMenuSetting,
  name: "Roles",
  path: "/settings/roles",
  icon: null,
};

export const MenuSettingAccounts: MenuModel = {
  id: idMenuSetting,
  name: "Accounts",
  path: "/settings/accounts",
  icon: null,
};

export const MenuLog: MenuModel = {
  id: 13,
  name: "Logs",
  path: "/logs",
  icon: <WorkHistoryOutlinedIcon />,
};

export const MenuChangelog: MenuModel = {
  id: 14,
  name: "Changelog",
  path: "/changelog",
  icon: <ChangeHistoryOutlinedIcon />,
};

export const MenuProfiles: MenuModel = {
  id: 15,
  name: "Profile",
  path: "/profile",
  icon: <Person2OutlinedIcon />,
};

// Menu Invoice
const idMenuInvoice = 16;
export const MenuInvoices: MenuModel = {
  id: idMenuInvoice,
  name: "Invoices",
  path: "/invoices",
  icon: <ReceiptOutlinedIcon />,
};

export const MenuInvoicesCreate: MenuModel = {
  id: idMenuInvoice,
  name: "New Invoice",
  path: "/invoices/create",
  icon: null,
};

export const MenuInvoicesUpdate: MenuModel = {
  id: idMenuInvoice,
  name: "Edit Invoice",
  path: "/invoices/update",
  icon: null,
};

export const MenuInvoicesDetails: MenuModel = {
  id: idMenuInvoice,
  name: "Invoice Details",
  path: "/invoices/details",
  icon: null,
};

export const MenuInvoicesOrderProduct: MenuModel = {
  id: idMenuInvoice,
  name: "Invoice Order Product",
  path: "/invoices/details/listorderproduct",
  icon: null,
};
