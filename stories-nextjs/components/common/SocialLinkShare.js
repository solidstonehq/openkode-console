import Link from "next/link";
import Image from "next/image";
import moment from 'moment';
import { getSocialShareLinks } from "../../services/utils";

const SocialLinkShare = ({showLabel, url, title, category}) => {

    const shareLinks = getSocialShareLinks(category, url, title);

    return (
       <>
          <ul className="header-social-network d-inline-block list-inline mr-15">
            {showLabel && showLabel == true &&
                 <li className="list-inline-item text-muted">
                    <span>Share this: </span>
                </li>
            }
           
            <li className="list-inline-item">
                <a
                    className="social-icon fb text-xs-center"
                    target="_blank"
                    href={shareLinks.facebook}
                >
                    <i className="elegant-icon social_facebook"></i>
                </a>
            </li>
            <li className="list-inline-item">
                <a
                    className="social-icon tw text-xs-center"
                    target="_blank"
                    href={shareLinks.twitter}
                >
                    <i className="elegant-icon social_twitter "></i>
                </a>
            </li>
            <li className="list-inline-item">
                <a
                    className="social-icon pt text-xs-center"
                    target="_blank"
                    href={shareLinks.pinterest}
                >
                    <i className="elegant-icon social_pinterest "></i>
                </a>
            </li>
        </ul>
       </>
    );
};

export default SocialLinkShare;
