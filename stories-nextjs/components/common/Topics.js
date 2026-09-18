import React from "react";
import Link from "next/link";
import { CategoryTagUrl } from "../../services/constants";
import AdBanner from "./AdBanner";

const Topics = ({tagCloud, category}) => {
    
    const categoryTagUrl = CategoryTagUrl[category];

    return (
        <>
            <div className="row">
            <div className="col-md-9">
                <div className="sidebar-widget widget_tagcloud mb-30"  data-wow-delay="0.2s">
                    <div className="widget-header-2 position-relative mb-30">
                        <h5 className="mt-5 mb-30">Topics</h5>
                    </div>
                    <div className="tagcloud mt-50">
                        {tagCloud.length > 0 && tagCloud.map((tag) => (
                            <a rel="tag" className="tag-cloud-link" href={ categoryTagUrl +  tag.term} key={tag.term}>
                                {tag.term}
                            </a>
                        ))}   
                    </div>
                </div> 
            </div>
            <div className="col-md-3">
                 <div className="mt-60">
                    </div><AdBanner id={"square"} />
                 </div>   
            </div>                    
        </>
    );
};

export default Topics;
