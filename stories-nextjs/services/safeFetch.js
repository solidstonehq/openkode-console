// Server-only: downloads a public web page for the event importer.
// Refuses private/internal addresses (checked when the connection is made, so DNS tricks and redirects can't get around it).
const dns = require('dns');
const http = require('http');
const https = require('https');
const net = require('net');

const MAX_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 4;
const TIMEOUT_MS = 8000;

const blocked = new net.BlockList();
[
    ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
    ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 4], ['240.0.0.0', 4],
].forEach(([address, prefix]) => blocked.addSubnet(address, prefix, 'ipv4'));
blocked.addAddress('::', 'ipv6');
blocked.addAddress('::1', 'ipv6');
blocked.addSubnet('fc00::', 7, 'ipv6');
blocked.addSubnet('fe80::', 10, 'ipv6');
blocked.addSubnet('ff00::', 8, 'ipv6');

const isBlockedAddress = (address) => {
    const family = net.isIP(address);
    return family === 0 || blocked.check(address, family === 4 ? 'ipv4' : 'ipv6');
};

const safeLookup = (hostname, options, callback) => {
    dns.lookup(hostname, { ...options, all: true }, (error, addresses) => {
        if (error) return callback(error);
        if (addresses.some((entry) => isBlockedAddress(entry.address))) {
            return callback(new Error('Address is not allowed'));
        }
        if (options && options.all) return callback(null, addresses);
        return callback(null, addresses[0].address, addresses[0].family);
    });
};

const parseTarget = (value) => {
    let url;
    try {
        url = new URL(value);
    } catch (e) {
        throw new Error('Not a valid URL');
    }

    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Only http and https URLs are allowed');
    if (url.username || url.password) throw new Error('URLs with credentials are not allowed');

    // Literal IPs skip the DNS lookup, so check them here.
    const host = url.hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && isBlockedAddress(host)) throw new Error('Address is not allowed');

    return url;
};

const requestOnce = (url) => new Promise((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http;

    const request = client.request(url, {
        method: 'GET',
        lookup: safeLookup,
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; OpenKodeEventImporter/1.0)',
            'Accept': 'text/html,application/xhtml+xml',
            'Accept-Encoding': 'identity',
        },
    }, (response) => {
        const status = response.statusCode;

        if (status >= 300 && status < 400 && response.headers.location) {
            response.resume();
            return resolve({ redirect: new URL(response.headers.location, url).toString() });
        }

        if (status !== 200) {
            response.resume();
            return reject(new Error(`The page responded with status ${status}`));
        }

        if (!/html|xml/i.test(response.headers['content-type'] || '')) {
            response.resume();
            return reject(new Error('The URL is not a web page'));
        }

        const chunks = [];
        let size = 0;
        response.on('data', (chunk) => {
            size += chunk.length;
            chunks.push(chunk);
            // The structured data sits in the head, so a truncated page is still useful.
            if (size > MAX_BYTES) response.destroy();
        });
        response.on('close', () => resolve({ html: Buffer.concat(chunks).toString('utf8') }));
        response.on('error', reject);
    });

    request.setTimeout(TIMEOUT_MS, () => request.destroy(new Error('The page took too long to respond')));
    request.on('error', reject);
    request.end();
});

const fetchPage = async (value) => {
    let target = value;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
        const result = await requestOnce(parseTarget(target));
        if (result.html !== undefined) return result.html;
        target = result.redirect;
    }

    throw new Error('Too many redirects');
};

module.exports = { fetchPage, isBlockedAddress };
