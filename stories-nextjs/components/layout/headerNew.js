import Link from "next/link";
import React from "react";
import Menu from "./menu";

const HeaderNew = ({ addClass, openSearch }) => {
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
                                            src="assets/imgs/theme/logo.png"
                                            height="100"
                                            alt=""
                                        />
                                    </a>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <Menu addClass={addClass} /> */}
            </header>
        </>
    );
};

export default HeaderNew;
