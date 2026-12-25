import { useEffect } from "react";
import { useRouter } from 'next/router';

// This app is the admin console only: the home page just forwards to it.
function Home() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/admin');
    }, []);

    return null;
}

export default Home;
