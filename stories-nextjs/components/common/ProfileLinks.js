import React from "react";
import Link from "next/link";

const ProfileLinks = ({socialLinks, homepage}) => {
    return (
        <>
           <ul className="header-social-network d-inline-block list-inline mr-15"> 
           {homepage && 
                <li className="list-inline-item">
                    <Link href={homepage}>
                    <a className="social-icon fb text-xs-center" target="_blank">
                        <i className="elegant-icon icon_link"></i>
                    </a>
                </Link>
                </li>
           }
           {socialLinks && socialLinks.map((link) => (
               <li className="list-inline-item" key={link}>
               {link.includes("github") &&
                 <Link href={link}>
                    <a className="social-icon gh text-xs-center" target="_blank">
                        <img src="/assets/imgs/icons/github.svg" />
                    </a>
                </Link>
               }
               {link.includes("linkedin") &&
                 <Link href={link}>
                    <a className="social-icon in text-xs-center" target="_blank">
                        <i className="elegant-icon social_linkedin"></i>
                    </a>
                </Link>
               }
               {link.includes("twitter") &&
                 <Link href={link}>
                    <a className="social-icon tw text-xs-center" target="_blank">
                        <i className="elegant-icon social_twitter"></i>
                    </a>
                </Link>
               }
               </li>
           ))}
           </ul>
        </>
    );
};

export default ProfileLinks;
