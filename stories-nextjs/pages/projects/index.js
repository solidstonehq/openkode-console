import { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/router';
import Layout from "../../components/layout/layout";
import { getUserProjects, errResponse, getProjectPageProperties, getProjectTagPageProperties } from "../../services/client";
import { Env } from '../../services/constants';
import Pagination from "../../components/common/Pagination";
import ProjectMainGrid from "../../components/common/ProjectMainGrid"
import AdBanner from '../../components/common/AdBanner';

const pageSize = Env.projectsLimit;
const category = "projects";

function Project({ data, page, tag, search, pageProps }) {

    const [currentPage, setCurrentPage] = useState(parseInt(page));
    const router = useRouter();
    const { projects, tagAggregation, techStackAggregation, licenseAggregation, totalHits } = data;
    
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
                                <div className="loop-grid mb-30">

                                    <div className="row">
                                        
                                        <ProjectMainGrid projects={projects} category={category} />
                                        
                                        <div className="col-lg-3">
                                        <div className="widget-area">

                                            <div className='mt-30 mb-30'>
                                                <AdBanner id={"square"} />
                                            </div>

                                        <div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
                                            {techStackAggregation.length > 0 &&
                                                <div
                                                    className="sidebar-widget widget_tagcloud wow fadeInUp animated mb-30"
                                                    data-wow-delay="0.2s"
                                                >
                                                    <div className="widget-header-2 position-relative mb-30">
                                                        <h5 className="mt-5 mb-30">TechStack</h5>
                                                    </div>
                                                    <div className="tagcloud mt-50">
                                                        {techStackAggregation.map((techagg) => (
                                                            <Link 
                                                            href={{
                                                                pathname: router.pathname,
                                                                query: { tag: tag ? encodeURI(techagg.term  + ',' + tag)  : techagg.term},
                                                            }}
                                                        >
                                                                <a rel="tag" className="tag-cloud-link pointer"
                                                                    onClick={() => setCurrentPage(1)}
                                                                >
                                                                    {techagg.term} ({techagg.count})
                                                                </a>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            }
                                            
                                            {tagAggregation.length > 0 &&
                                                <div
                                                    className="sidebar-widget widget_tagcloud wow fadeInUp animated mb-30"
                                                    data-wow-delay="0.2s"
                                                >
                                                    <div className="widget-header-2 position-relative mb-30">
                                                        <h5 className="mt-5 mb-30">Tagcloud</h5>
                                                    </div>
                                                    <div className="tagcloud mt-50">
                                                        {tagAggregation.map((tagagg) => (
                                                            <Link 
                                                            href={{
                                                            pathname: router.pathname,
                                                            query: { tag: tag ? encodeURI(tagagg.term  + ',' + tag)  : tagagg.term
                                                        },
                                                            }}
                                                        >
                                                            <a  rel="tag" className="tag-cloud-link pointer" 
                                                                onClick={() => setCurrentPage(1)} >
                                                                {tagagg.term} ({tagagg.count})
                                                            </a>
                                                        </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            }

                                            {licenseAggregation.length > 0 &&
                                                <div
                                                    className="sidebar-widget widget_tagcloud wow fadeInUp animated mb-30"
                                                    data-wow-delay="0.2s"
                                                >
                                                    <div className="widget-header-2 position-relative mb-30">
                                                        <h5 className="mt-5 mb-30">License</h5>
                                                    </div>
                                                    <div className="tagcloud mt-50">
                                                        {licenseAggregation.map((tagagg) => (
                                                            <Link 
                                                            href={{
                                                            pathname: router.pathname,
                                                            query: { tag: tag ? encodeURI(tagagg.term  + ',' + tag)  : tagagg.term
                                                                },
                                                            }}
                                                        >
                                                            <a rel="tag" className="tag-cloud-link pointer"
                                                                onClick={() => setCurrentPage(1)}
                                                                >
                                                                    {tagagg.term} ({tagagg.count})
                                                                </a>
                                                            
                                                        </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            }
                                        </div>

                                        </div>
                                        </div>

                                    </div>

                                    <div className="pagination-area mb-30">
                                        <Pagination
                                            className="pagination-bar"
                                            pageQuery = { {
                                                ...(search && search.length > 0 && { 'search': search}),
                                                ...(tag && { 'tag': encodeURI(tag)})
                                            }}
                                            currentPage={currentPage}
                                            totalCount={totalHits}
                                            pageSize={pageSize}
                                            route={router.pathname}
                                            onPageChange={page => {
                                                setCurrentPage(page)
                                            }} 
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
               
                </main>
            </Layout>
        </>
    );
}

export async function getServerSideProps({ params, query}) {

    const limit = pageSize;
    const from = query && query.page ? query.page === 1 ? 0 : ((query.page - 1) * limit) : 0;
    const projects = await getUserProjects(from, limit, {'category': "projects", 'search': query && query.search, 'tagAll': query && query.tag});
    if (!projects) return errResponse;

    const pageProps = query && query.tag ? getProjectTagPageProperties(query.tag) : getProjectPageProperties();

    return {
        props: {
            data: projects,
            page: query && query.page ? query.page : 1,
            search: query && query.search || null,
            techStack: query && query.techStack || [],
            tag: query && query.tag || '',
            pageProps
        }
    }

}

export default Project;
