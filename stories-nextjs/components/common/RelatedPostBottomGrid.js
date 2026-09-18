import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from 'next/router';
import moment from 'moment';
import { groupStories  } from "../../services/utils";
import { CategoryUrl } from "../../services/constants";
import { getImageUrl } from "../../services/utils"

const RelatedPostBottomGrid = ({title, stories, category, displayDate}) => {

    let batchId = 0;

    const router = useRouter();

    const categoryUrl = CategoryUrl[category];

    const [storiesGroup, setStoriesGroup] = useState([]);
    const initComponent = async () => {
        setStoriesGroup(groupStories(stories, 3, 3));
    };

    useEffect(() => {
        initComponent();
    }, []);

    const openArticle = (article) => {
		router.push({
			pathname: `/${article.category.slug}/${article.slug}`
		})
    };

    return (
        <>
            <div className="site-bottom pt-20 pb-50">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="sidebar-widget widget-latest-posts mb-30">
                                <div className="widget-header-2 position-relative mb-30">
                                    <h5 className="mt-5 mb-30"> {title} </h5>
                                </div>
                            </div>
                        </div>    
                    </div>
                    <div className="row">
                       {storiesGroup.length > 0 && storiesGroup.map((storyBatch) => (  
                        <div className="col-lg-4 col-md-6" key={batchId++}>
                            <div className="post-block-list post-module-1">
                            <ul className="list-post">
                                {storyBatch.map((story) => (
                                    <li className="mb-30" key={story.slug}>
                                        <div className="d-flex hover-up-2 transition-normal">
                                            <div className="post-thumb post-thumb-80 d-flex mr-15 border-radius-5 img-hover-scale overflow-hidden">
                                                <img src={getImageUrl(story.imageUrl)} />                                                
                                            </div>
                                            <div className="post-content media-body">
                                                <h6 className="post-title mb-15 text-limit-2-row font-medium">
                                                    
                                                    <a href={categoryUrl + story.slug} prefetch={false}>
                                                         {story.title}
                                                    </a>
                                                    
                                                </h6>
                                                {displayDate &&
                                                    <div className="entry-meta meta-1 float-left font-x-small text-uppercase">
                                                        <span className="post-on">
                                                            {moment(story.publishedAt).format('ll')}
                                                        </span>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    </li>
                                ))}
                                </ul>
                                </div>
                                </div> 
                            ))}                                     
                    </div>  
                </div>                
             </div>          
        </>
    );
};

export default RelatedPostBottomGrid;
