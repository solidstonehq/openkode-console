import React from "react";
React.useLayoutEffect = React.useEffect;
import { useEffect, useState } from "react";
import { useRouter } from 'next/router'
import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { NotificationsProvider } from '@mantine/notifications';
import { isAuthenticated } from '../services/dataService';

import 'react-perfect-scrollbar/dist/css/styles.css';
import "../public/assets/css/style.css";
import "../public/assets/css/widgets.css";
import "../public/assets/css/components/admin.css";
import "../public/assets/css/responsive.css";
import 'metismenujs/style';

// Every page needs a login except these.
const PUBLIC_PATHS = ['/login-page', '/logout'];
const isProtectedPath = (path) => !PUBLIC_PATHS.includes(path);

function MyApp({ Component, pageProps }) {
    const router = useRouter()
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        const check = (url) => {
            const path = url.split('?')[0].split('#')[0];

            if (isProtectedPath(path) && !isAuthenticated()) {
                setAuthorized(false);
                router.replace('/login-page');
            } else {
                setAuthorized(true);
            }
        };

        check(router.asPath);

        router.events.on('routeChangeStart', check);
        return () => {
            router.events.off('routeChangeStart', check);
        }
    }, []);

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
        {!(isProtectedPath(router.pathname) && !authorized) && <Component {...pageProps} />}
        </NotificationsProvider>
        </ModalsProvider>
    </MantineProvider>
    )
    
}

export default MyApp;
