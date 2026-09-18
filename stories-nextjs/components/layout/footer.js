import Link from "next/link";
import React from "react";
import Newsletter from "../common/Newsletter";
import SocialButton from "../common/SocialButton"
import { Env } from "../../services/constants";

const Footer = ({ removeClass }) => {
    return (
        <>
            <footer className="pt-50 pb-20 bg-grey">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-6">
                            <div className="sidebar-widget wow fadeInUp animated mb-30">
                                <div className="widget-header-2 position-relative mb-30">
                                    <h5 className="mt-5 mb-30">Open Kode</h5>
                                </div>
                                <div className="textwidget">
                                    <p>
                                        {Env.title}
                                    </p>
                                    <p>
                                        <strong className="color-black">
                                            Follow us
                                        </strong>
                                    </p>
                                    <br />
                                    <SocialButton />       
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                            <div
                                className="sidebar-widget widget_categories wow fadeInUp animated mb-30"
                                data-wow-delay="0.1s"
                            >
                                <div className="widget-header-2 position-relative mb-30">
                                    <h5 className="mt-5 mb-30">Quick link</h5>
                                </div>
                                <ul className="font-small">
                                    <li className="cat-item cat-item-2">
                                        <Link href="/about-us">
                                            <a>About US</a>
                                        </Link>
                                    </li>
                                    <li className="cat-item cat-item-4">
                                        <Link href="/terms-and-conditions">
                                            <a>Terms and Conditions</a>
                                        </Link>
                                    </li>
                                    <li className="cat-item cat-item-5">
                                        <Link href="/privacy-policy">
                                            <a>Privacy Policy</a>
                                        </Link>
                                    </li>
                                    <li className="cat-item cat-item-7">
                                        <Link href="/contact-us">
                                            <a>Contact</a>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        
                        <div className="col-lg-4 col-md-6">
                            <Newsletter />
                        </div>
                    </div>
                    <div className="footer-copy-right pt-30 mt-20 wow fadeInUp animated">
                        <p className="float-md-left font-small text-muted">
                            © 2023 OpenKode {" "}
                        </p>
                        <p className="float-md-right font-small text-muted">
                             License: Creative Commons BY-NC
                        </p>
                    </div>
                </div>
            </footer>

            <div className="dark-mark" onClick={removeClass}></div>
        </>
    );
};

export default Footer;
