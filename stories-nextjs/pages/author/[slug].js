import { useState } from 'react';
import Layout from "../../components/layout/layout";
import { useRouter } from 'next/router';
import { getUserArticles, errResponse, getAuthorPageProperties, getHomePageProperties } from "../../services/client";
import PostsMainGrid from "../../components/common/PostsMainGrid"
import Pagination from "../../components/common/Pagination";
import AuthorBox from "../../components/common/AuthorBox"

const PageSize = 21;

function ArticleByAuthor({data, author, page, search, pageProps}) {

    const [currentPage, setCurrentPage] = useState(1);
    const router = useRouter();
    const { articles, tagCloud, totalHits } = data;
    
    return (
        <>
            <Layout pageProps={pageProps}>
                <main>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-11">
                                <AuthorBox author={author} />
                                <br />

                                <div className="hot-tags pt-30 pb-30 font-small align-self-center">
                                    <div className="widget-header-3">
                                        <div className="row align-self-center">
                                            <div className="col-md-4 align-self-center">
                                                <h5 className="widget-title">
                                                    Posts by Author
                                                </h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="loop-grid mb-30">
                                    
                                    <PostsMainGrid articles={articles} category={"articles"} />

                                    <div className="pagination-area mb-30">
                                        <Pagination
                                            className="pagination-bar"
                                            pageQuery = { {
                                                ...({ 'tag': encodeURI('')})
                                            }}
                                            currentPage={currentPage}
                                            totalCount={totalHits}
                                            pageSize={PageSize}
                                            route={"/author/" + author.slug}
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

    const { slug } = params;

    const limit = 21;
    const from = query && query.page ? query.page === 1 ? 0 : ((query.page - 1) * limit) : 0;
    const data = await getUserArticles(from, limit, {'author': slug});
    if (!data) return errResponse;

    const author = (data.articles.length > 0) ? data.articles[0].author : null
    const pageProps = author ? getAuthorPageProperties(author) : getHomePageProperties();
  
    return {
        props: {
            data,
            author,
            page: query && query.page ? query.page : 1,
            search: query && query.search || null,
            pageProps
        }
    }

}

export default ArticleByAuthor;
