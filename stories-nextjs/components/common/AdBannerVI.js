
import { useEffect } from 'react';
import Script from "next/script";
import { AdProps_VI } from '../../services/constants';

const AdBannerVI = ({id}) => {

    const { mode, slotId, width, height } = AdProps_VI[id];

    let style = { width, height, display:"inline-block"}

    useEffect(() => {
        try {
            (vitag.Init = window.vitag.Init || []).push(function () { viAPItag.display(slotId) })
        } 
        catch (err) {
            console.log(err);
        }
    }, []);

    return (
        <>
        {process.env.NODE_ENV == 'production' &&
            <div 
                className="adsbyvli" 
                style={style}
                data-ad-slot={slotId} />
        }
        </>
    );
};

export default AdBannerVI;