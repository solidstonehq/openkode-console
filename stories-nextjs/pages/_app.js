import React from "react";
React.useLayoutEffect = React.useEffect;
import { useEffect } from "react";
import { useRouter } from 'next/router'
import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { NotificationsProvider } from '@mantine/notifications';

import 'react-perfect-scrollbar/dist/css/styles.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../public/assets/css/style.css";
import "../public/assets/css/widgets.css";
import "../public/assets/css/components/admin.css";
import "../public/assets/css/components/client.css";
import "../public/assets/css/components/pagination.css";
import "../public/assets/css/responsive.css";
import 'metismenujs/dist/metismenujs.css';
import "../public/assets/css/custom.css"

function MyApp({ Component, pageProps }) {
    const router = useRouter()

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.WOW = require("wowjs");
        }

        new WOW.WOW().init();

        const hasGridClass = document.querySelector('.grid-sizer');
        
        if (hasGridClass != null) {
            const xyz = require("masonry-layout");
            var msnry = new xyz(".grid", {
                itemSelector: ".grid-item",
                columnWidth: ".grid-sizer"
            });
        }    

        router.events.on('routeChangeError', handleRouteChangeError)
        
        return () => {
            router.events.off('routeChangeError', handleRouteChangeError)
          }
    }, []);

    const handleRouteChangeError = (err, url, { shallow }) => {
        console.log(err)
        console.log(url)
        console.log(shallow)
    }

    return(
    <MantineProvider>
        <ModalsProvider>
    <NotificationsProvider position="top-right" zIndex={2077}> 
        <Component {...pageProps} />
        </NotificationsProvider>
        </ModalsProvider>
    </MantineProvider>
    )
    
}

export default MyApp;
