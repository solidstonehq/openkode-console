import Link from "next/link";
import Image from "next/image";
import moment from 'moment';
import { CategoryUrl } from "../../services/constants";

const RelatedPostsSidebar = ({relatedArticles, category}) => {

    const categoryUrl = CategoryUrl[category];

    return (
        <>
            <div className="sidebar-widget widget-latest-posts mb-50">
                <div className="widget-header-2 position-relative mb-30">
                    <h5 className="mt-5 mb-30">
                        Related Posts
                    </h5>
                </div>

                <div className="post-block-list post-module-1 post-module-5">
                <ul className="list-post">
                  {relatedArticles && relatedArticles.map((story) => (
                    <li className="mb-30">
                        <div className="d-flex bg-white has-border p-25 hover-up-2 transition-normal border-radius-5">
                            <div className="post-thumb post-thumb-80 d-flex mr-15 border-radius-5 img-hover-scale overflow-hidden">
                                    <Link href={categoryUrl + story.slug}>
                                        <a className="color-white">
                                            <img
                                                src={story.imageUrl}
                                                alt=""
                                            />
                                        </a>
                                    </Link>
                            </div>
                            <div className="post-content media-body">
                                <h6 className="post-title mb-15 text-limit-2-row font-medium">
                                    <Link href="/#">
                                        <a href={categoryUrl + story.slug}>
                                            {story.title}
                                        </a>
                                    </Link>
                                </h6>
                            </div>    
                                 
                        </div>
                    </li>
                    ))}    
                </ul>    
               </div> 
            </div>
        </>
    );
};

export default RelatedPostsSidebar;
