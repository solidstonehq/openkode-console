import { React } from 'react'
import Link from "next/link";
import moment from 'moment';
import AdBanner from './AdBanner';
import { CategoryTagUrl, CategoryUrl } from "../../services/constants";

// For animation use wow fadeInUp animated

const PostMainGrid = ({articles, category, showAds = true}) => {
    
    const categoryTagUrl = CategoryTagUrl[category];
    const categoryUrl = CategoryUrl[category];

    let counter = 0

    const displayAds = () => {
        return (counter++ == 3) ? showAds : false;
    };

    return (
        <>
            <div className="row">
                {articles && articles.length === 0 && 
                    <h6 className="post-title mb-15 text-limit-2-row font-medium ml-20">
                        No Data to Display
                    </h6>
                }
                {articles && articles.length > 0 && articles.map((article) => (
                    <>
                    
                    { displayAds() && 
                        <div className="col-md-12 mb-30"> 
                            <AdBanner id={"middlebar"} key={"middlebar"} /> 
                        </div> 
                    }

                    <article 
                            className="col-lg-4 col-md-6 mb-30"
                            key={article.slug}
                        >
                        <div className="post-card-1 border-radius-10 hover-up">
                            
                            <a href={categoryUrl + article.slug}>
                                <div
                                    className="post-thumb thumb-overlay1 img-hover-slide position-relative"
                                    style={{
                                        backgroundImage:
                                            `url(${article.imageUrl})`,
                                    }}
                                >
                                </div>
                            </a>
                                                        
                            <div className="post-content p-30">
                                <div className="entry-meta meta-0 font-small mb-10">
                                {article.tags && article.tags.slice(0,1).map((tag) => (
                                    <a href={categoryTagUrl + tag} key={tag}>
                                         <span className="post-tag">
                                            {tag}
                                        </span>
                                    </a>
                                ))}

                                </div>
                                <div className="d-flex post-card-content">
                                    <h5 className="post-title mb-20 font-weight-900">
                                        <a href={categoryUrl + article.slug}>
                                            {article.title}
                                        </a>                                           
                                    </h5>
                                    <p className="mb-2">
                                       <img
                                            className="img-circle-author"
                                            src={article.author.profileImage}
                                            alt=""
                                        />
                                        <a href={"/author/" + article.author.slug}>
                                            <span className="pl-5 author-name font-weight-bold overflow-hidden">
                                                {article.author && article.author.name}
                                            </span>
                                        </a>
                                    </p>
                                    <div className="entry-meta meta-1 float-left font-x-small text-uppercase">
                                        <span className="post-on">
                                            {moment(article.publishedAt).format('ll')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                    </>
                ))}

            </div>                  
        </>
    );
};

export default PostMainGrid;
