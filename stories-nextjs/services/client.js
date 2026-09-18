import { get, post, put } from './dataService';
import {Env, CategoryUrl, CategoryTagUrl, CategoryTitle} from "./constants"
import { getImageUrl } from './utils'
import { encrypt } from './crypto';

const scriptMap = new Map();

export {
    getHome,
    getUserArticles,
    getUserArticleDetail,
    getUserProjects,
    getUserProjectDetail,
    getMostPopular,
    getPage,
    sendSubscriptionRequest,
    createNewSubscriber,
    subscribe,
    unsubscribe,
    loadScripts,
    getClientScript,
    getProjectPageProperties,
    getProjectDetailPageProperties,
    getArticleDetailPageProperties,
    getArticlePageProperties,
    getPageProperties,
    getHomePageProperties,
    getAuthorPageProperties,
    getProjectTagPageProperties,
    getArticleTagPageProperties,
    errResponse
}

const errResponse = {
    notFound: true 
}

async function getHome() {

    try{
       const res = await get(`cms/home`, null, false);
       return res.data;
    } 
    catch (e) {
        return null;
    }

}

async function getUserArticles(from, limit, filter = {}) {
    try{
        let queryString = `from=${from}&limit=${limit}`

        if (filter.title)  queryString += `&title=${filter.title}`
        if (filter.author) queryString += `&author=${filter.author}`
        if (filter.category) queryString += `&category=${filter.category}`
        if (filter.status) queryString += `&status=${filter.status}`
        if (filter.search) queryString += `&q=${filter.search}`
        if (filter.tags) queryString += `&tags=${filter.tags}`
       
        const res = await get(`cms/articles?${queryString}`, null, false);
        return res.data;
    } 
    catch (e) {
        return null;
    }
}

async function getUserArticleDetail(slug) {

    try {
        const res = await get(`cms/articles/slug/${slug}`, null, false);
        return res.data;
    }
    catch (e) {
        return null;
    }
}

async function getUserProjects(from, limit, filter = {}) {
    try{
        let queryString = `from=${from}&limit=${limit}`

        if (filter.title)  queryString += `&title=${filter.title}`
        if (filter.author) queryString += `&author=${filter.author}`
        if (filter.category) queryString += `&category=${filter.category}`
        if (filter.status) queryString += `&status=${filter.status}`
        if (filter.search) queryString += `&q=${filter.search}`
        if (filter.tags) queryString += `&tags=${filter.tags}`
        if (filter.tagAll) queryString += `&tagAll=${filter.tagAll}`

        const res = await get(`cms/projects?${queryString}`, null, false);
        return res.data;
    } 
    catch (e) {
        return null;
    }
}

async function getUserProjectDetail(slug) {

    try {
        const res = await get(`cms/projects/slug/${slug}`, null, false);
        return res.data;
    }
    catch (e) {
        return null;
    }
}

async function getScripts() {

    try {
        const res = await get(`cms/scripts`, null, false);
        let scripts = res.data;

        scripts.forEach(item => {
            scriptMap.set(item.slug, item.content);
        });
        
    }
    catch (e) {
        return null;
    }
}

async function loadScripts() {

    await getScripts();
}


function getClientScript(slug) {

    return scriptMap.get(slug) || '<script></script>';
}

async function getPage(slug) {
    
    try {
        const res = await get(`cms/pages/slug/${slug}`, null, false);
        return res.data;
    }
    catch (e) {
        return null;
    }
}


async function getMostPopular() {
    
    try{
        const res = await get(`cms/articles/popular?category=articles`, null, false);
        return res.data;
    } 
    catch (e) {
        throw e;
    }
}

async function sendSubscriptionRequest(emailId) {
    
    try {

        let encryptedData = encrypt(emailId);
        
        let data = {
            emailId : encryptedData.text,
            iv: encryptedData.ivString
        }

        const response = await fetch('/api/subscribers', {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            }
        });

        await response.json();
    } 
    catch (e) {
        throw e;
    }
}

async function createNewSubscriber(emailId) {

    try{

        let data = {
            emailId
        }

        const res = await post(`subscribers`, data, null, false);
        return res.data;
    } 
    catch (e) {
        throw e;
    }
}

async function subscribe(token) {

    try{
        let queryParam = `token=${token}&action=subscribe`
        const res = await put(`subscribers/update-status?${queryParam}`, {}, null, false);
        return res.data;
    } 
    catch (e) {
        throw e;
    }
}

async function unsubscribe(token) {

    try{
        let queryParam = `token=${token}&action=unsubscribe`
        const res = await put(`subscribers/update-status?${queryParam}`, {}, null, false);
        return res.data;
    } 
    catch (e) {
        throw e;
    }
}


function getHomePageProperties(slug) {
    return {
        title: Env.title,
        description: Env.description,
        url: Env.website + slug,
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: "open source, open source news"
    }
}

function getAuthorPageProperties(author) {
    return {
        title: `${author.name} Blackslate profile`,
        description: `${author.name} Blackslate profile`,
        url: Env.website + CategoryUrl["author"] + author.slug,
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: "open source, open source news"
    }
}

function getPageProperties(page) {
    return {
        title: page.title,
        description: Env.description,
        url: Env.website + page.slug,
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: "open source, open source news"
    }
}

function getProjectPageProperties() {
    return {
        title: 'Discover Open Source Projects',
        description: Env.description,
        url: Env.website + CategoryUrl["projects"],
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: "open source, open source news, open source projects"
    }
}

function getProjectTagPageProperties(tag) {
    return {
        title: `${tag} - open source projects`,
        description: Env.description,
        url: Env.website + CategoryTagUrl["projects"] + tag,
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: tag
    }
}

function getProjectDetailPageProperties(project) {
    return {
        title: project.title,
        description: project.description,
        url: Env.website + CategoryUrl["projects"] + project.slug,
        imageUrl: getImageUrl(project.imageUrl),
        keywords: project.tags.join(",")
    }
}

function getArticlePageProperties(category) {
    return {
        title: CategoryTitle[category],
        description: Env.description,
        url: Env.website + CategoryUrl[category],
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: "open source, open source news, artificial intelligence, machine learning, cloud, mobile, tech stack"
    }
}

function getArticleTagPageProperties(category, tag) {
    return {
        title: `${tag} - ${CategoryTitle[category]}`,
        description: Env.description,
        url: Env.website + CategoryTagUrl[category] +  tag,
        imageUrl: Env.website + "/assets/imgs/theme/logo.png",
        keywords: tag
    }
}

function getArticleDetailPageProperties(article, category) {
    return {
        title: article.title,
        description: article.description,
        url: Env.website + CategoryUrl[category] + article.slug,
        imageUrl: getImageUrl(article.imageUrl),
        keywords: article.tags.join(",")
    }
}