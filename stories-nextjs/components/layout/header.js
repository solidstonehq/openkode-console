import Link from "next/link";
import React from "react";
import Menu from "./menu";
import AdBanner from "../common/AdBanner";
import AdBannerVI from "../common/AdBannerVI";

const Header = ({ addClass, openSearch }) => {
    return (
        <>
            <header className="main-header header-style-1 font-heading">
                <div className="header-top">
                    <div className="container">
                        <div className="row pt-20 pb-20">
                            <div className="col-md-3 col-xs-6">
                                <Link href="/">
                                    <a>
                                        <img
                                            className="logo"
                                            src="/assets/imgs/theme/logo.png"
                                            height="100"
                                            alt=""
                                        />
                                    </a>
                                </Link>
                                <link href="/assets/prism/prism.css" rel="stylesheet" />
                                <script src="/assets/prism/prism.js" type="text/javascript"></script>
                            </div>
                            <div className="col-md-8">
                                <AdBannerVI id={"topbar"} />
                            </div>
                        </div>
                    </div>
                </div>
                <Menu addClass={addClass} openSearch={openSearch} />
            </header>
        </>
    );
};

export default Header;
