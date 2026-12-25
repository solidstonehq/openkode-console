// Reads schema.org Event data (application/ld+json) from a page and maps it onto the event form.
// Pure functions, so it works in the browser and in the API route.

const EXTRA_EVENT_TYPES = ['Festival', 'Hackathon', 'CourseInstance', 'EventSeries'];

const asArray = (value) => value === undefined || value === null ? [] : Array.isArray(value) ? value : [value];

const text = (value) => {
    const first = asArray(value)[0];
    if (typeof first === 'string') return first.trim();
    if (first && typeof first === 'object') return text(first.name || first['@value'] || '');
    return '';
};

const typesOf = (node) => asArray(node && node['@type']).map(String);

const isEventNode = (node) => typesOf(node).some((type) => /Event$/.test(type) || EXTRA_EVENT_TYPES.includes(type));

const collectNodes = (value, nodes) => {
    if (Array.isArray(value)) {
        value.forEach((item) => collectNodes(item, nodes));
    } else if (value && typeof value === 'object') {
        nodes.push(value);
        collectNodes(value['@graph'], nodes);
    }
};

// Returns the first Event found in the page's ld+json blocks, or null.
export const extractEventNode = (html) => {
    const nodes = [];
    const scripts = /<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi;
    let match;

    while ((match = scripts.exec(html)) !== null) {
        const raw = match[1].replace(/^\s*<!--/, '').replace(/-->\s*$/, '').replace(/^\s*\/\/\s*<!\[CDATA\[/, '').replace(/\/\/\s*\]\]>\s*$/, '').trim();
        try {
            collectNodes(JSON.parse(raw), nodes);
        } catch (e) {
            // Malformed block: skip it and keep looking.
        }
    }

    const events = nodes.filter(isEventNode);
    return events.find((node) => node.startDate) || events[0] || null;
};

// "2026-05-01T09:00:00+05:30" -> "2026-05-01T09:00": keeps the wall-clock time written on the page.
const toLocalDateTime = (value) => {
    const raw = text(value);
    if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(raw)) return raw.substring(0, 16).replace(' ', 'T');
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return `${raw}T00:00`;
    return '';
};

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const toContent = (value) => {
    const raw = text(value);
    if (!raw) return '';
    if (/<[a-z][\s\S]*>/i.test(raw)) return raw;
    return raw.split(/\n{2,}/).map((paragraph) => `<p>${escapeHtml(paragraph.trim()).replace(/\n/g, '<br>')}</p>`).join('');
};

const toMode = (node) => {
    const attendance = asArray(node.eventAttendanceMode).map(String).join(' ');
    if (/Mixed/i.test(attendance)) return 'HYBRID';
    if (/Offline/i.test(attendance)) return 'INPERSON';
    if (/Online/i.test(attendance)) return 'ONLINE';

    const locations = asArray(node.location);
    const hasVirtual = locations.some((location) => typesOf(location).includes('VirtualLocation'));
    const hasPlace = locations.some((location) => typesOf(location).includes('Place') || (location && location.address));
    if (hasVirtual && hasPlace) return 'HYBRID';
    if (hasVirtual) return 'ONLINE';
    if (hasPlace) return 'INPERSON';
    return '';
};

const toPaymentMode = (node) => {
    const prices = [];
    asArray(node.offers).forEach((offer) => {
        ['price', 'lowPrice', 'highPrice'].forEach((field) => {
            if (offer && offer[field] !== undefined && offer[field] !== '') {
                const price = parseFloat(String(offer[field]).replace(/,/g, ''));
                if (!Number.isNaN(price)) prices.push(price);
            }
        });
    });

    if (prices.length === 0) return node.isAccessibleForFree === true ? 'FREE' : '';

    const free = prices.some((price) => price === 0);
    const paid = prices.some((price) => price > 0);
    if (free && paid) return 'HYBRID';
    return paid ? 'PAID' : 'FREE';
};

const EVENT_TYPE_KEYWORDS = [
    ['HACKATHON', /hackathon|hackfest/i],
    ['WEBINAR', /webinar/i],
    ['WORKSHOP', /workshop|bootcamp/i],
    ['MEETUP', /meetup|meet-up/i],
    ['CONFERENCE', /conference|summit|symposium|\bcon\b/i],
];

const toEventType = (node) => {
    const headline = `${typesOf(node).join(' ')} ${text(node.name)}`;
    const description = text(node.description).substring(0, 400);

    for (const source of [headline, description]) {
        const found = EVENT_TYPE_KEYWORDS.find(([, pattern]) => pattern.test(source));
        if (found) return found[0];
    }
    return '';
};

const toTags = (value) => {
    const keywords = asArray(value).flatMap((item) => typeof item === 'string' ? item.split(',') : [text(item)]);
    return keywords.map((keyword) => keyword.trim()).filter(Boolean).slice(0, 10);
};

// Maps one schema.org Event onto the form's fields. Only fields with a value are returned.
export const mapEventNode = (node) => {
    if (!node) return {};

    const place = asArray(node.location).find((location) => typesOf(location).includes('Place') || (location && location.address));
    const address = place && place.address;
    const addressObject = address && typeof address === 'object' ? address : {};
    const organizer = asArray(node.organizer)[0];
    const eventUrl = text(node.url);

    const mapped = {
        title: text(node.name),
        content: toContent(node.description),
        startAt: toLocalDateTime(node.startDate),
        endAt: toLocalDateTime(node.endDate),
        eventType: toEventType(node),
        mode: toMode(node),
        paymentMode: toPaymentMode(node),
        venue: place ? text(place.name) || (typeof address === 'string' ? address.trim() : '') : '',
        city: text(addressObject.addressLocality),
        state: text(addressObject.addressRegion),
        country: text(addressObject.addressCountry),
        organizerName: text(organizer),
        organizerUrl: organizer && typeof organizer === 'object' ? text(organizer.url) : '',
        eventUrl: /^https?:\/\//i.test(eventUrl) ? eventUrl : '',
        tags: toTags(node.keywords),
    };

    Object.keys(mapped).forEach((key) => {
        const value = mapped[key];
        if (value === '' || (Array.isArray(value) && value.length === 0)) delete mapped[key];
    });

    return mapped;
};

// Combines the mapped pages (first page wins) into changes for the form, touching only fields that are still empty.
export const buildFill = (current, mappedPages) => {
    const changes = {};

    mappedPages.forEach((mapped) => {
        Object.keys(mapped).forEach((key) => {
            if (key in changes) return;

            const value = current[key];
            const isEmpty = Array.isArray(value) ? value.length === 0 : !value;
            if (isEmpty) changes[key] = mapped[key];
        });
    });

    return changes;
};
