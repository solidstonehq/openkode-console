import {Env, CategoryUrl} from "./constants"

export {
    groupStories,
    getSocialShareLinks,
    getFullUrlPath,
    getImageUrl,
    getViewCountText,
    slugify,
    cleanSlug,
    randomSuffix,
    eventSlugify
}

// Slug from a title: lowercase letters, digits and single hyphens only.
function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Slug typed by hand: same rules, but keep a trailing hyphen so the next word can be typed.
function cleanSlug(value) {
    return value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-');
}

const SUFFIX_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';

// Random lowercase letters and digits, e.g. "k3x9qd7a".
function randomSuffix(length = 8) {
    const values = new Uint8Array(length);
    window.crypto.getRandomValues(values);
    return Array.from(values, (value) => SUFFIX_CHARS[value % SUFFIX_CHARS.length]).join('');
}

// Event slug: the title plus a random suffix, because the same organizer repeats event names.
// "Bruno Product Hackathon 2027" + "xyzdgdgd" -> "bruno-product-hackathon-2027-xyzdgdgd"
function eventSlugify(title, suffix) {
    const base = slugify(title);
    return base ? `${base}-${suffix}` : '';
}

const DEFAULT_IMAGE = '/assets/imgs/theme/foss.jpg'

function groupStories(stories, numOfGroups, itemsPerGroup) {

    let storyGroup = []
    
    for (let i =0; i < numOfGroups; i++) {
        let storyBatch = [];
        let batchCount = 0;
        
        while(stories.length > 0) {
            storyBatch.push(stories.pop());
            if (++batchCount >= itemsPerGroup) {
                break;
            }
        }

        storyGroup.push(storyBatch);
    }

    return storyGroup;
}

function getSocialShareLinks(category, slug, title) {

    let url = getFullUrlPath(category, slug);
    let encodeTitle = encodeURIComponent(title);
    let encodeUrl   = encodeURIComponent(url);

    return {
        facebook : `https://www.facebook.com/sharer/sharer.php?u=${encodeUrl}`,
        twitter:   `https://twitter.com/intent/tweet?text=${encodeTitle}&url=${encodeUrl}`,
        pinterest: `https://pinterest.com/pin/create/button/?url=${encodeUrl}&description=${encodeTitle}`,
        linkedin:  `https://www.linkedin.com/shareArticle?mini=true&url=${encodeUrl}&title=${encodeTitle}`
    }
}

function getFullUrlPath(category, slug) {
    return Env.website + CategoryUrl[category] + slug;
}

function getImageUrl(imageUrl) {

    return (imageUrl && imageUrl.length > 0)
            ? imageUrl
            : DEFAULT_IMAGE;
}

function getViewCountText(views) {

    console.log(views);

    let text = ""

    if (views > 10000000) {
        text = Math.floor(views / 1000000) + " M";
    }
    else if (views > 10000) {
        text = Math.floor(views / 1000) + " K";
    }
    else {
        text = "" + views;
    }

    return text;
}