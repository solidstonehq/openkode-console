
import { getScript } from "../../services/scriptTags"
import parse from 'html-react-parser';

const ScriptLoader = ({id}) => {
    
    const scriptContent = process.env.NODE_ENV == 'production'
                            ? getScript(id)
                            : ''
    
    return (
        <>
            { parse(scriptContent) }
        </>
    )
}

export default ScriptLoader;