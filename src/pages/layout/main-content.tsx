import { useEffect, useState } from "react";
import { Toolbar } from "@mui/material";
import { useDrawerContext } from "../../context/drawer-context-provider";
import { MyDiv, MyDivFixed } from "../../components/custom-css";
import { Outlet } from "react-router-dom";
import Navbar from "./navbar";

export default function MainContent() {
  const { open } = useDrawerContext();
  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = () => {
    window.scrollY > 30 ? setIsScroll(true) : setIsScroll(false);
  };

  return (
    <MyDivFixed open={open}>
      <Navbar scroll={isScroll} />
      <Toolbar />
      <MyDiv>
        <Outlet />
      </MyDiv>
    </MyDivFixed>
  );
}
