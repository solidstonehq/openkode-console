import React from "react";
import Link from "next/link";

import { SocialLinks } from "../../services/constants"

const SocialButton = () => {
    return (
        <>
            <ul className="header-social-network d-inline-block list-inline mr-15">
                <li className="list-inline-item">
                    <a className="social-icon rss text-xs-center" target="_blank" href={SocialLinks["rss"]}>
                        <i className="elegant-icon social_rss "></i>
                    </a>
                </li>                
            </ul>
        </>
    );
};

export default SocialButton;
/*

<li className="list-inline-item">
    <Link href={SocialLinks["gh"]}>
        <a className="social-icon gh text-xs-center" target="_blank" href={SocialLinks["gh"]}>
            <img src="/assets/imgs/icons/github.svg" />
        </a>
    </Link>
</li>
<li className="list-inline-item">
    <Link href={SocialLinks["tw"]}>
        <a className="social-icon tw text-xs-center" target="_blank" href={SocialLinks["tw"]}>
            <i className="elegant-icon social_twitter "></i>
        </a>
    </Link>
</li>
<li className="list-inline-item">
    <Link href={SocialLinks["ds"]}>
        <a className="social-icon gh text-xs-center" target="_blank" href={SocialLinks["ds"]}>
            <img src="/assets/imgs/icons/discord.png" />
        </a>
    </Link>
</li>
<li className="list-inline-item">
    <Link href={SocialLinks["tm"]}>
        <a className="social-icon gh text-xs-center" target="_blank" href={SocialLinks["tm"]}>
            <img src="/assets/imgs/icons/telegram.png" />
        </a>
    </Link>
</li>

*/