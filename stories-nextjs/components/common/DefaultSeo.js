import React from 'react';
import Head from "next/head";
import Script from "next/script";
import HeaderScript from './HeaderScript';

const DefaultSeo = ({ pageProps }) => {
    
    return (
        <>
            {pageProps && pageProps.title && 
                <> 
                <Head>
                <meta charSet="utf-8"/>
                <meta name="viewport" content="initial-scale=1.0, width=device-width"/>
                
                <link rel="canonical" href={pageProps.url}/>

                <title>{pageProps.title}</title>
                <meta name="description" content={pageProps.description} />
                
                <meta property="og:type" content="article" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:site_name" content="BlackSlate"/>
                <meta property="og:title" content={pageProps.title} key="title" />
                <meta property="og:description" content={pageProps.description} />
                <meta property="og:keywords" content={pageProps.keywords} />
                <meta property="og:url" content={pageProps.url}/>
                
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@blackslate" />
                <meta name="twitter:creator" content="@blackslate" />
                <meta name="twitter:image" content={pageProps.imageUrl} />
                <meta name="twitter:title" content={pageProps.title} />
                <meta name="twitter:description" content={pageProps.description} />

                <meta name="google-adsense-account" content="ca-pub-7961512063098822" />

                <link rel="icon" type="image/png" href="/assets/imgs/theme/favicon.png"></link>  
                </Head>
                <Script 
                    async defer
                    src='//cdn.vlitag.com/w/b2d34d0b-0df3-493d-afd2-f3fd9844d47e.js' 
                />   
                <Script>
                    {`var vitag = vitag || {};vitag.gdprShowConsentToolButton = false;`}
                </Script>
                <HeaderScript />
            </>
            }    
                                     
        </>
    );
};

export default DefaultSeo;
