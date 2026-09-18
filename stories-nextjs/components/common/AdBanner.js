
import { useEffect } from 'react';
import { Env, AdProps } from '../../services/constants';

const AdBanner = ({id}) => {

    const { mode, slotId, width, height } = AdProps[id];

    let style = {}
    let defaultProps = {}

    if (mode == "responsive") {
        
        defaultProps = {
            "data-ad-format" : "auto",
            "data-full-width-responsive" : "true"
        }

        style = {
            display: 'block',
            overflow: 'hidden'
        }
    }
    else {

        style = {
            display: 'block',
            overflow: 'hidden',
            width,
            height
        }
    }

    useEffect(() => {
        try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } 
        catch (err) {
            console.log(err);
        }
    }, []);

    return (
        <>
        {process.env.NODE_ENV == 'production' &&
            <ins
                className="adsbygoogle adbanner-customize"
                style={{
                    ...style
                }}
                data-ad-client={ Env.pubId }
                data-ad-slot={slotId}
                {...defaultProps}            
            />
        }
        </>
    );
};

export default AdBanner;