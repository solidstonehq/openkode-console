import Link from "next/link";
import { useEffect } from "react";
import MetisMenu from "metismenujs";
import PerfectScrollbar from 'react-perfect-scrollbar'

const NavMenu = ({ isToggled }) => {
    useEffect(() => {
        new MetisMenu("#metismenu");
    }, []);

    return (
        <>
            <div className={isToggled ? "mobilemenu active" : "mobilemenu hide"}>
                <PerfectScrollbar>
                    <ul className="metismenu text-muted" id="metismenu">
                        <li>
                            <a href="/"> 
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="/projects">
                                Open Source
                            </a>
                        </li>
                        <li>
                            <a href="/articles">
                                Articles
                            </a>
                        </li>
                        <li>
                            <a href="/tech-stack">
                                Tech Stack
                            </a>
                        </li>
                        <li>
                            <a href="/news">
                                News
                            </a>
                        </li>
                        <li>
                            <a href="/contact-us">
                                Contact Us
                            </a>
                        </li>
                    </ul>
                </PerfectScrollbar>
            </div>

        </>
    );
};

export default NavMenu;
