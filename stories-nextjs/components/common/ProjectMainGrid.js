import Link from "next/link";
import { CategoryTagUrl, CategoryUrl } from "../../services/constants";
import { getImageUrl } from "../../services/utils"
import AdBanner from './AdBanner';

const ProjectMainGrid = ({projects, category, showAds = true }) => {

    const categoryTagUrl = CategoryTagUrl[category];
    const categoryUrl = CategoryUrl[category];

    let counter = 0;

    const displayAds = () => {
        return (counter++ == 6) ? showAds : false;
    };

    return (
        <>
            <div className="col-md-9">
            <div className="loop-list loop-list-style-1">
                <div className="row">
                    {projects && projects.length === 0 && 
                        <h6 className="post-title mb-15 text-limit-2-row font-medium ml-20">
                            No Data to Display
                        </h6>
                    }

                    {projects && projects.length > 0 && projects.map((project) => (
                        <> 
                        
                        { displayAds() && 
                            <div className="col-md-12 mb-30"> 
                                <AdBanner id={"middlebar"} key={"middlebar"} /> 
                            </div> 
                        }

                        <article 
                            className="col-lg-4 col-md-6 mb-30"
                            key={project.slug}
                        >
                        <div className="post-card-1 border-radius-10 hover-up">
                            <a href={categoryUrl + project.slug}>   
                            
                                <div
                                    className="post-thumb thumb-overlay1 img-hover-small-slide position-relative"
                                    style={{
                                        backgroundImage:
                                        `url(${getImageUrl(project.imageUrl)})`,
                                    }}
                                >
                                </div>
                            </a>
                            
                            <div className="post-content p-30">
                                <div className="entry-meta meta-0 font-small mb-10">
                                {project.tags && project.tags.slice(0,1).map((tag) => (
                                    <a rel="tag" href={categoryTagUrl + tag} key={tag}>
                                       <span className="post-tag">
                                            {tag}
                                        </span>
                                    </a>
                                ))}

                                </div>
                                <div className="d-flex post-card-content">
                                    <h5 className="post-title mb-20 font-weight-900">
                                        <a href={categoryUrl + project.slug}>   
                                            {project.title}
                                        </a>
                                    </h5>
                                </div>
                            </div>
                        </div>
                      </article>
                      </>
                    ))}
                </div>
            </div>
        </div>
        </>
    );

}

export default ProjectMainGrid;