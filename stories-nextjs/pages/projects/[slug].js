import Link from "next/link";
import { useEffect } from "react"
import parse from 'html-react-parser';
import Layout from "../../components/layout/layout";
import prism from '../../public/assets/prism/prism.js';
import RelatedPostBottomGrid  from "../../components/common/RelatedPostBottomGrid";
import SocialLinkShare from "../../components/common/SocialLinkShare";
import Sidebar from "../../components/common/Sidebar";
import { getUserProjectDetail, getProjectDetailPageProperties, errResponse } from "../../services/client";

function ProjectDetail( {story, pageProps}) {
    
    const category = "projects";
    const { project: { project }, relatedProjects} = story;

    useEffect(() => {
        prism.highlightAll();
      }, []);
    
    return (
        <>
          <Layout pageProps={pageProps}>
            <div className="container">    
                <div className="row mb-50">
                <div className="col-md-8"> 
                    <main className="pb-10">
                        <div className="single-content">
                           <div className="entry-header-style-1 mb-50 pt-50">
                                <h1 className="entry-title mb-50 font-weight-900">
                                    {project && project.title}
                                </h1>
                               <div className="row">
                                    <div className="col-md-12 text-right d-none d-md-inline">
                                        <SocialLinkShare 
                                            showLabel={true} 
                                            url={project.slug} 
                                            title={project.title}
                                            category={category}
                                        />
                                    </div>    
                              </div>
                              {/* <!--end single header--> */}
                              {project.imageUrl && 
                              <figure className="image mb-30 m-auto text-center border-radius-10">
                                    <img
                                        className="border-radius-10"
                                        src={project && project.imageUrl}
                                        alt="post-title"
                                    />
                                </figure>
                                }

                                <div className="entry-main-content mt-10 mb-50">
                                <div>
                                    { parse(project.content) }
                                </div>   

                                {project.urls && project.urls.map((url) =>(
                                    <Link href={url} key={url}>
                                        <a target="_blank">
                                           <div className="text-primary mt-5"> {url} </div>
                                        </a>
                                    </Link>
                                ))}   
                                
                                <div className="row mt-20">
                                    <div className="col-md-1"> License: </div>   
                                    <div className="col-md-6"> 
                                        <div className="sidebar-widget widget_tagcloud tagcloud">
                                        {project.license.length > 0 && project.license.map((license) => (
                                            <a className="tag-cloud-link" href={ "/projects?tag=" + license} key={license}>
                                               {license}
                                            </a>
                                        ))}   
                                    </div>     
                                    </div>     
                                </div>

                                <div className="row">
                                    <div className="col-md-1"> Tech: </div>   
                                    <div className="col-md-6"> 
                                        <div className="sidebar-widget widget_tagcloud tagcloud">
                                        {project.techStack.length > 0 && project.techStack.map((term) => (
                                            <a className="tag-cloud-link" href={ "/projects?tag=" + term} key={term}>
                                               {term}
                                            </a>
                                        ))}   
                                    </div>     
                                    </div>     
                                </div>

                                <div className="row">
                                    <div className="col-md-1"> Tags: </div>   
                                    <div className="col-md-8"> 
                                        <div className="sidebar-widget widget_tagcloud tagcloud">
                                        {project.tags.length > 0 && project.tags.map((term) => (
                                            <a className="tag-cloud-link" href={ "/projects?tag=" + term} key={term}>
                                              {term}
                                            </a>
                                        ))}   
                                    </div>     
                                    </div>     
                                </div>

                            </div> 
                          </div>   
                        </div>
                     </main>
                  </div> 
                  <div className="col-md-3"> 
                    <Sidebar showAdSlot2={false} /> 
                 </div>                     
                </div> 

                <RelatedPostBottomGrid title={"Related Projects"} stories={relatedProjects} category={category} displayDate={false} />
                
             </div>
           </Layout>
        </>
    );
}
export default ProjectDetail;

export async function getServerSideProps(context) {
    const { params } = context;
    const { slug } = params;

    const story = await getUserProjectDetail(slug);
    if (!story) return errResponse;

    const pageProps = getProjectDetailPageProperties(story.project.project);

    return {
        props: {
            story,
            pageProps
        }
    }
}
