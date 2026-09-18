import Script from 'next/script'
import { useEffect, useRef } from 'react'

import { AdProps_VI } from '../../services/constants';

const AdTerra = ({id}) => {

    const { mode, slotId, width, height } = AdProps_VI[id];
    const banner = useRef();


    const atOptions = {
        key: '8c7522e31eafd8a3d39ce4bfb7888f37',
        format: 'iframe',
        height: 90,
        width: 728,
        params: {},
    }
    useEffect(() => {
        if (banner.current && !banner.current.firstChild) {
            const conf = document.createElement('script')
            const script = document.createElement('script')
            script.type = 'text/javascript'
            script.src = `//www.profitablecreativeformat.com/8c7522e31eafd8a3d39ce4bfb7888f37/invoke.js`
            conf.innerHTML = `atOptions = ${JSON.stringify(atOptions)}`

            banner.current.append(conf)
            banner.current.append(script)
        }
    }, [banner])

    return <div ref={banner}></div>
};

export default AdTerra;