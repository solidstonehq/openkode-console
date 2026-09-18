import Layout from "./../components/layout/layout";
import { getHome, getHomePageProperties, errResponse } from "../services/client";
import { Category } from "../services/constants";
import PostsMainGrid from "../components/common/PostsMainGrid"
import ProjectMainGrid from "../components/common/ProjectMainGrid"
import Sidebar from "../components/common/Sidebar";

function Home({projects, articles, techStack, pageProps}) {

    return (
        <>
            <Layout pageProps={pageProps}>
            <main>
                <div className="container">
                    <div className="row">
                    <div className="col-lg-12">  
                    <div className="hot-tags pt-30 pb-30 font-small align-self-center">
                        <div className="widget-header-3">
                            <div className="row align-self-center">
                                <div className="col-md-4 align-self-center">
                                    <h5 className="widget-title">
                                        Projects
                                    </h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>  
                        <ProjectMainGrid 
                                    projects={projects} 
                                    category={Category.projects} 
                                    showAds={false} />

                        <div className="col-lg-3 pl-10">
                            <Sidebar showNewsletter={false} />    
                        </div> 
                    </div>
                
                     
                </div>                    
            </main>
            </Layout>
        </>
    );
}

export async function getServerSideProps() {

    let home = await getHome();
    const pageProps = getHomePageProperties();

    if (!home) {
        return errResponse;
    }
    
    const { projects, articles, techStack } = home;
    
    return {
        props: {
            projects,
            articles,
            techStack,
            pageProps
        }
    }

}


export default Home;
