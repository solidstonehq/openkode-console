import { ADMIN_API_SERVER } from "../../services/dataService";
import { extractEventNode } from "../../services/eventParser";
import { fetchPage } from "../../services/safeFetch";

const MAX_URLS = 2;

// Only signed-in admins may use this: the caller's token has to be accepted by the backend.
const isAuthorized = async (req) => {
    const authorization = req.headers.authorization || '';
    if (!/^Bearer\s+\S+/.test(authorization)) return false;

    try {
        const response = await fetch(`${ADMIN_API_SERVER}/api/events?from=0&limit=1`, { headers: { Authorization: authorization } });
        return response.ok;
    } catch (e) {
        return false;
    }
};

export default async function (req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    if (!(await isAuthorized(req))) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    const urls = req.body && Array.isArray(req.body.urls) ? req.body.urls : [];
    if (urls.length === 0 || urls.length > MAX_URLS || urls.some((url) => typeof url !== 'string')) {
        return res.status(400).json({ message: `Send between 1 and ${MAX_URLS} URLs` });
    }

    const results = await Promise.all(urls.map(async (url) => {
        try {
            const html = await fetchPage(url);
            return { url, event: extractEventNode(html) };
        } catch (error) {
            return { url, event: null, error: error.message };
        }
    }));

    res.status(200).json({ results });
}
