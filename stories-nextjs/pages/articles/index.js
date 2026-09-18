import { useState } from 'react';
import Layout from "../../components/layout/layout";
import { useRouter } from 'next/router';
import { getUserArticles, getArticlePageProperties, errResponse } from "../../services/client";
import RelatedPostBottomGrid from "../../components/common/RelatedPostBottomGrid";
import Topics from "../../components/common/Topics";
import PostsMainGrid from "../../components/common/PostsMainGrid"
import Pagination from "../../components/common/Pagination";
import { Env } from "../../services/constants"

const pageSize = Env.postsLimit;

function Article({data, pageProps, page, search}) {

    const category = "articles";
    const [currentPage, setCurrentPage] = useState(parseInt(page));
    const router = useRouter();
    const { articles, tagCloud, mostPopular, totalHits } = data;
    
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
                                                    Articles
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
                                            route={router.pathname}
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

export async function getServerSideProps({ params, query}) {

    const limit = pageSize;
    const from = query && query.page ? query.page === 1 ? 0 : ((query.page - 1) * limit) : 0;
    const searchText = query && query.search ? query.search : null;
    const articles = await getUserArticles(from, limit, {'category': "articles", 'search': searchText});
    const pageProps = getArticlePageProperties("articles");

    if (!articles) return errResponse;

    return {
        props: {
            data: articles,
            pageProps,
            page: query && query.page ? query.page : 1,
            search: query && query.search ?  query.search : null
        }
    }

}

export default Article;
