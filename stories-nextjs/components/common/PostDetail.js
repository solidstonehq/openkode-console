import React from "react";
import { useEffect, useState } from "react"
import Link from "next/link";
import parse from 'html-react-parser';
import moment from "moment";
import prism from '../../public/assets/prism/prism.js';
import SocialLinkShare from "./SocialLinkShare";
import AuthorBox from "./AuthorBox";
import { getViewCountText } from '../../services/utils';
import { CategoryTagUrl } from '../../services/constants'

const readingTime = require('reading-time');

const PostDetail = ({ post, category }) => {
    
    const [mounted, setMounted] = useState(false);
    let { article, author, stats } = post
    const { text: readTime } = readingTime(article.content);
    const categoryTagUrl = CategoryTagUrl[category];

    useEffect(() => {
        
        prism.highlightAll();
        setMounted(true);

    },[article.slug]);

    //if (!mounted) return null;

    return (
        <>
            <main className="pb-30">
            <div className="container single-content">
            <div className="entry-header-style-1 mb-50 pt-50">
                <h1 className="entry-title mb-50 font-weight-900">
                    {article && article.title}
                </h1>
                <div className="row">
                    <div className="col-md-6">
                        <div className="entry-meta align-items-center meta-2 font-small color-muted">
                            <div className="mb-5">
                                <a className="author-avatar" href={"/author/" + author.slug}>
                                <img
                                    className="img-circle"
                                    src={author.profileImage}
                                    alt=""
                                />
                                </a>
                                By{" "}
                                <a href={"/author/" + author.slug}>
                                    <span className="author-name font-weight-bold">
                                        {author && author.name}
                                    </span>
                                </a>
                            </div>
                            <span className="mr-10">
                                {" "}
                                {moment(article.publishedAt).format('ll')}
                            </span>
                            <span className="has-dot mr-10">
                                {" "}
                                {readTime}
                            </span>
                        </div>
                    </div>    
                    <div className="col-md-6 text-right d-none d-md-inline">
                        <SocialLinkShare 
                            showLabel={true} 
                            category={category}
                            url={article.slug} 
                            title={article.title}
                        />
                    </div>    
                </div>
                {/* <!--end single header--> */}
                <figure className="image mt-10 mb-30 m-auto text-center border-radius-10">
                    <img
                        className="border-radius-10"
                        src={article && article.imageUrl}
                        alt="post-title"
                    />
                </figure>
                <div className=" entry-main-content mb-50">
                <div> 
                    { parse(article.content) }
                </div>      

                <div className="widget_tagcloud tagcloud mt-50">
                {article.tags && article.tags.map((tag) => (
                    <a className="tag-cloud-link" href={ categoryTagUrl +  tag} key={tag}>
                       {tag}
                    </a>
                ))}
                </div>
            </div> 
            </div>   
        </div>
        {/* <!--author box--> */}
        <AuthorBox author={author} />
        </main>
        
        </>
    );
};

export default PostDetail;
