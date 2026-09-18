
import Script from "next/script";
import { Env } from '../../services/constants';

const HeaderScript = () => {
   
    return (
        <>
           {process.env.NODE_ENV == 'production' &&
           <>
           <Script 
                async 
                src = {`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${Env.pubId}`} 
                crossorigin = {"anonymous"}
                strategy={"afterInteractive"}
            />

            <Script 
                async 
                src = {`https://www.googletagmanager.com/gtag/js?id=${Env.analyticsId}`} 
                crossorigin = {"anonymous"}
                strategy={"afterInteractive"}
            />

            <Script
                id="gtag-init"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());

                    gtag('config', '${Env.analyticsId}');
                    `,
                }}
            />    
            
            </>
            }
        </>
    )
}

export default HeaderScript;