import Link from "next/link";
import React from "react";
import UserMenu from "./userMenu";

const HeaderAdmin = () => {
    return (
        <>
            <header className="main-header header-style-1 font-heading header-top-remove-space">
                <div className="header-top header-top-remove-width">
                    <div className="container">
                        <div className="row pt-20 pb-20">
                            <div className="col-md-2 col-xs-6">
                                <Link href="/">
                                    <a>
                                        <img
                                            className="logo"
                                            src="../../assets/imgs/theme/logo.png"
                                            height="80"
                                            alt=""
                                        />
                                    </a>
                                </Link>
                            </div>
                            <div className="col-md-8 col-xs-6"></div>
                            <div className="col-md-2 col-xs-6 text-right header-top-right ">
                                <UserMenu />
                            </div>
                        </div>
                    </div>
                </div>
               
            </header>
        </>
    );
};

export default HeaderAdmin;
