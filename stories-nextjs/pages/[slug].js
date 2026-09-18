import React from "react";
import Layout from "../components/layout/layout";
import { getPage } from "../services/client";
import { getPageProperties } from "../services/client";
import parse from 'html-react-parser';

const PageDetail = ({ page, pageProps}) => {
    
    return (
        <>
            <Layout pageProps={pageProps}>
            <div key={page.slug}>    
                <div className="row mb-50">
                <div className="col-lg-1"> </div>
                <div className="col-lg-8"> 
                    <div className=" entry-main-content mt-10 mb-50">
                     <h2> {page.title} </h2>   
                    <div> 
                        { parse(page.content) }
                    </div> 
                    </div>  
                </div>                      
                </div> 
             </div>
           </Layout>
        </>
    );
};

export default PageDetail;

export async function getServerSideProps(context) {
    const { params } = context;
    const { slug } = params;
    
    const page = await getPage(slug);
    if (!page) {
        return {
            notFound: true
          }
    }

    const pageProps = getPageProperties(page);

    return {
        props: {
            page,
            pageProps
        }
    }
}
