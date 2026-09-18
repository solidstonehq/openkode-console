import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from "../../../components/layout/layout";
import { getUserArticles, errResponse, getArticleTagPageProperties } from "../../../services/client";
import PostsMainGrid from "../../../components/common/PostsMainGrid"
import Pagination from "../../../components/common/Pagination";
import RelatedPostBottomGrid from "../../../components/common/RelatedPostBottomGrid";
import Topics from "../../../components/common/Topics";
import { Env, CategoryTagUrl } from "../../../services/constants"

const pageSize = Env.postsLimit;
const category = "tech-stack";

function Tag( {data, page, pageProps, search, urlPath}) {
    const router = useRouter();
    
    const {  articles, tagCloud, mostPopular, totalHits } = data;
    const [currentPage, setCurrentPage] = useState(parseInt(page));

    return (<>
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
                                                    Featured posts
                                                </h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="loop-grid mb-30">
                                    
                                    <PostsMainGrid articles={articles} category={category} />

                                    <div className="pagination-area mb-30">
                                        <Pagination
                                            className="pagination-bar"
                                            pageQuery = { {
                                                ...(search && search.length > 0 && { 'search': search})
                                            }}
                                            currentPage={currentPage}
                                            totalCount={totalHits}
                                            pageSize={pageSize}
                                            route={urlPath}
                                            onPageChange={page => {
                                                setCurrentPage(page)
                                            }} 
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    
                        <Topics tagCloud={tagCloud} category={category} />
                        
                        <RelatedPostBottomGrid title={"Most Popular"} stories={mostPopular} category={category} displayDate={true} />
                    </div>
                </main>
            </Layout>
        </>
    );
}
export default Tag;

export async function getServerSideProps(context, query) {
    const { params } = context;
    const { dynamicTag } = params;
   
    const limit = pageSize;
    const from = query && query.page ? query.page === 1 ? 0 : ((query.page - 1) * limit) : 0;
    const searchText = query && query.search ? query.search : null;
    const articles = await getUserArticles(from, limit,  {'category': category, 'tags': dynamicTag, 'search': searchText});
    if (!articles) return errResponse;

    const pageProps = getArticleTagPageProperties(category, dynamicTag);
    const urlPath = CategoryTagUrl[category] +  dynamicTag;

    return {
        props: {
            data: articles,
            page: query && query.page ? query.page : 1,
            search: query && query.search ?  query.search : null,
            pageProps,
            urlPath
        }
    }

}
