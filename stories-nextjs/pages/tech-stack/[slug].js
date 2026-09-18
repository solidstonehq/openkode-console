import Link from "next/link";
import Layout from "../../components/layout/layout";
import RelatedPostBottomGrid  from "../../components/common/RelatedPostBottomGrid";
import PostDetail from "../../components/common/PostDetail";
import Sidebar from "../../components/common/Sidebar";

import { getUserArticleDetail, getArticleDetailPageProperties, errResponse } from "../../services/client";

const category = "tech-stack";

function StackDetail( {story, pageProps}) {
    
    const { post, relatedArticles} = story;
    
    return (
        <>
          <Layout pageProps={pageProps}>
            <div className="container" key={post.article.slug}>    
                <div className="row mb-50">
                    <div className="col-md-9"> 
                        <PostDetail post={post} category={category} />    
                    </div> 
                    <div className="col-md-3"> 
                        <Sidebar /> 
                    </div>                      
                </div> 
                
                <RelatedPostBottomGrid title={"Related Articles"} stories={relatedArticles} category={category} displayDate={true} />
             </div>
           </Layout>
        </>
    );
}
export default StackDetail;

export async function getServerSideProps(context) {
    const { params } = context;
    const { slug } = params;

    const story = await getUserArticleDetail(slug);
    if (!story) return errResponse;

    const pageProps = getArticleDetailPageProperties(story.post.article, category);
    
    return {
        props: {
            story,
            pageProps
        }
    }
}
