import React, { useState } from "react";
import Bottom from "./bottom";
import Search from "../elements/search";
import Footer from "./footer";
import Header from "./header";
import BackToTop from "../elements/backToTop";
import Head from "next/head";
import DefaultSeo from "../common/DefaultSeo"

const Layout = ({ pageProps, children }) => {
    const addClass = () => {
        document.body.classList.add("canvas-opened");
    };

    const removeClass = () => {
        document.body.classList.remove("canvas-opened");
    };

    const openSearch = () => {
        document.body.classList.toggle("open-search-form");
    };

    return (
        <>
            <DefaultSeo pageProps={pageProps} />
            
            <Header addClass={addClass} openSearch={openSearch} />
            
            <Search />

            {children}

            <Footer removeClass={removeClass} />
            <BackToTop />
        </>
    );
};

export default Layout;
