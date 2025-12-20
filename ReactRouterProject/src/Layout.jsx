import React from "react";
import Home from "./Components/Home/Home";
import { Outlet } from "react-router";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";

export default function Layout(){
    return(
        <> //fregment
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}