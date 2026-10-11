import { destroy, get, post, put } from './dataService';
import { encrypt } from './crypto';

export {
    getArticle,
    getArticles,
    saveArticle,
    modifyArticle,
    deleteArticle,
    getAuthors,
    getAuthor,
    getAuthorOptions,
    getStatus,
    getCategories,
    getCategoryMap,
    getPages,
    getPage,
    modifyPage,
    savePage,
    uploadImage,
    saveAuthor,
    modifyAuthor,
    getUsers,
    getUserOptions,
    getUser,
    getRole,
    saveUser,
    modifyUser,
    getNews,
    getNewsLetter,
    modifyNews,
    saveNews,
    getSubscribers,
    getSubscriber,
    modifySubscriber,
    saveSubscriber,
    getContacts,
    getContact,
    modifyContact,
    saveContact,
    getProjects,
    getProject,
    modifyProject,
    saveProject,
    deleteProject,
    getTweets,
    getTweet,
    modifyTweet,
    saveTweet,
    deleteTweet,
    getSettings,
    getSetting,
    modifySetting,
    saveSetting,
    deleteSetting,
    getScripts,
    getScript,
    modifyScript,
    saveScript,
    deleteScript,
    getRepoUrls,
    getRepoUrl,
    saveRepoUrl,
    saveRepoUrlsBulk,
    modifyRepoUrl,
    deleteRepoUrl,
    changePassword,
    authenticate,
    getAllLicenses,
    getAllLicenseNames,
    login,
    logout
};

const TOKEN_KEY = 'auth-token';
const USER_ROLE_KEY = 'user-role';
const AUTHOR_ID_KEY = 'author-id';
const USERNAME_KEY = 'username-key'

//Cache
const categoryMap = new Map();
const licenses = [];

let categories, authors

async function getArticle(id) {
    try{
        const { data } = await get(`articles/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function getArticles(from, limit, filter = {}) {
    try{

        let queryString = `from=${from}&limit=${limit}`

        if (filter.title)  queryString += `&title=${filter.title}`
        if (filter.author) queryString += `&author=${filter.author}`
        if (filter.category) queryString += `&category=${filter.category}`
        if (filter.status) queryString += `&status=${filter.status}`

        const res = await get(`articles?${queryString}`);
        return res.data;
    } 
    catch (e) {
        throw e;
    }
}

async function saveArticle(article) {
    try{
        const res = await post(`articles`, article);
        return res;
    } catch (e) {
        throw e;
    }
}

async function modifyArticle(article, id) {
    try{
        const res = await put(`articles/${id}`, article);
        return res;
    } catch (e) {
        throw e;
    }
}

async function deleteArticle(id) {
    try{
        await destroy(`articles/${id}`);
    } catch (e) {
        throw e;
    }
}

async function getAuthors(from, limit, filter = false) {
    try{
        const { data } = await get(`authors?from=${from}&limit=${limit}`);            
        return data;
    } catch (e) {
        throw e;
    }
}

function clearAuthorCache() {
    authors = [];
}

async function getAuthorOptions() {

    if (authors && authors.length > 0) return authors;

    try{
        const { data } = await get(`authors?from=0&limit=100`);
            
        authors = data.map(author =>{ return { value: author.id, label: author.name} });
        
    } catch (e) {
        throw e;
    }

    return authors;
}

async function getAuthor(id) {
    try{
        const { data } = await get(`authors/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyAuthor(author, id) {
    
    try{
        const res = await put(`authors/${id}`, author);
        clearAuthorCache();
        return res;
    } catch (e) {
        throw e;
    }
}

async function saveAuthor(author) {
    try{
        const res = await post(`authors`, author);
        clearAuthorCache();
        return res;
    } catch (e) {
        throw e;
    }
}

async function getStatus() {
    return ['draft', 'review', 'approved', 'silent-approval', 'published', 'delete', 'deleted']
}

async function getRole() {
    return ['ADMIN', 'EDITOR', 'USER', 'AUTHOR', 'STAFF']
}

async function getCategories() {

    if (categories) return categories;

    try{

        categories = [
            {
                value: 'article',
                label: 'Article'
            },
            {
                value: 'tech-stack',
                label: 'Tech Stack'
            },
            {
                value: 'news',
                label: 'News'
            }
        ]

        //const { data: {items} } = await get(`categories/all`);
            
        //categories = items.map(category =>{ return {  value: category.id, label: category.name} });        
    } catch (e) {
        throw e;
    }

    return categories;
}

async function getCategoryMap() {

    console.log(categoryMap);

    if (categoryMap.size > 0) return categoryMap;

    try{
        //const { data: {items} } = await get(`categories/all`);

        const items = getCategories();
        categoryMap.set('article', 'Article')
        /*
        items.forEach(category => {
            categoryMap.set(category.value, category.label)
        })
        */    
        
    } catch (e) {
        throw e;
    }

    return categoryMap;
}

async function authenticate(credentials) {

    return await post(`users/authenticate`, credentials);

}

async function login(emailId, password) {
    
    try {

        let encryptedData = encrypt(password);
       
        let credentials = {
            emailId,
            password : encryptedData.text,
            iv: encryptedData.ivString
        }

        const response = await fetch('/api/auth', {
                method: 'POST',
                body: JSON.stringify(credentials),
                headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            }
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message);
        }

        const { username, token, role } = data;
        
        if(token){
            sessionStorage.setItem(TOKEN_KEY, token);
            sessionStorage.setItem(USER_ROLE_KEY, role);
        }
    } 
    catch (e) {
        throw e;
    }
}

async function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_ROLE_KEY);
    sessionStorage.removeItem(AUTHOR_ID_KEY);
    window.location = '/login-page';
}


async function uploadImage(files, type = 'posts') {
    try{
        const  bodyFormData = new FormData();
        bodyFormData.append('file', files); 

        const { data } = await post(`file-store/images/${type}`, bodyFormData);
        return data;
    } catch (e) {
        throw e;
    }
}


async function savePage(page) {
    try{
        const res = await post(`pages`, page);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getPages() {
    try{
        const { data } = await get(`pages`);
        console.log(data);
        return data;
    } catch (e) {
        throw e;
    }
}

async function getPage(id) {
    try{
        const { data } = await get(`pages/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyPage(page, id) {
    try{
        const res = await put(`pages/${id}`, page);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getUsers(filter = false) {
    try{
        const { data } = await get(`users`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function getUserOptions(role) {
    try{
        const { data } = await get(`users?role=${role}`);
        
        const users = data.map(user =>{ return { value: user.id, label: user.name} });
        
        return users;
    } catch (e) {
        throw e;
    }
}

async function getUser(id) {
    try{
        const { data } = await get(`users/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function saveUser(user) {
    try{
        const res = await post(`users`, user);
        return res;
    } catch (e) {
        throw e;
    }
}

async function modifyUser(user, id) {
    try{
        const res = await put(`users/${id}`, user);
        return res;
    } catch (e) {
        throw e;
    }
}


async function getNews() {
    try{
        const { data } = await get(`newsletters/all`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function saveNews(news) {
    try{
        const res = await post(`newsletters`, news);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getNewsLetter(id) {
    try{
        const { data } = await get(`newsletters/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyNews(news, id) {
    try{
        const res = await put(`newsletters/${id}`, news);
        return res;
    } catch (e) {
        throw e;
    }
}


async function getSubscribers(filter = false) {
    try{
        const { data: {items} } = await get(`subscribers/all`);
        return items;
    } catch (e) {
        throw e;
    }
}

async function saveSubscriber(subscriber) {
    try{
        const res = await post(`subscribers`, subscriber);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getSubscriber(id) {
    try{
        const { data } = await get(`subscribers/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifySubscriber(subscriber, id) {
    try{
        const res = await put(`subscribers/${id}`, subscriber);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getContacts() {
    try{
        const { data: {items} } = await get(`contacts/all`);
        return items;
    } catch (e) {
        throw e;
    }
}

async function saveContact(contact) {
    try{
        const res = await post(`contacts`, contact);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getContact(id) {
    try{
        const { data } = await get(`contacts/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyContact(contact, id) {
    try{
        const res = await put(`contacts/${id}`, contact);
        return res;
    } catch (e) {
        throw e;
    }
}


async function getProjects(from, limit, filter = {}) {
    try {

        let queryString = `from=${from}&limit=${limit}`

        if (filter.title) queryString += `&title=${filter.title}`
        if (filter.slug)  queryString += `&slug=${filter.slug}`
        if (filter.url)   queryString += `&url=${filter.url}`
        if (filter.tags)   queryString += `&tags=${filter.tags}`
        if (filter.status) queryString += `&status=${filter.status}`

        const res = await get(`projects?${queryString}`);
        return res.data;

    } catch (e) {
        throw e;
    }
}

async function saveProject(project) {
    try{
        const res = await post(`projects`, project);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getProject(id) {
    try{
        const { data } = await get(`projects/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyProject(project, id) {
    try{
        const res = await put(`projects/${id}`, project);
        return res;
    } catch (e) {
        throw e;
    }
}

async function deleteProject(id) {
    try{
        await destroy(`projects/${id}`);
    } catch (e) {
        throw e;
    }
}

async function getTweets() {
    try{
        const { data: {items} } = await get(`tweets/all`);
        return items;
    } catch (e) {
        throw e;
    }   
}

async function saveTweet(project) {
    try{
        const res = await post(`tweets`, project);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getTweet(id) {
    try{
        const { data } = await get(`tweets/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyTweet(project, id) {
    try{
        const res = await put(`tweets/${id}`, project);
        return res;
    } catch (e) {
        throw e;
    }
}

async function deleteTweet(id) {
    try{
        await destroy(`tweets/${id}`);
    } catch (e) {
        throw e;
    }
}

async function getSettings() {
    try{
        const { data: {items} } = await get(`block-settings/all`);
        return items;
    } catch (e) {
        throw e;
    }
}

async function saveSetting(setting) {
    try{
        const res = await post(`block-settings`, setting);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getSetting(id) {
    try{
        const { data } = await get(`block-settings/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifySetting(setting, id) {
    try{
        const res = await put(`block-settings/${id}`, setting);
        return res;
    } catch (e) {
        throw e;
    }
}

async function deleteSetting(id) {
    try{
        await destroy(`block-settings/${id}`);
    } catch (e) {
        throw e;
    }
}



async function getScripts() {
    try{
        const { data: {items} } = await get(`scripts/all`);
        return items;
    } catch (e) {
        throw e;
    }
}

async function saveScript(script) {
    try{
        const res = await post(`scripts`, script);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getScript(id) {
    try{
        const { data } = await get(`scripts/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function modifyScript(script, id) {
    try{
        const res = await put(`scripts/${id}`, script);
        return res;
    } catch (e) {
        throw e;
    }
}

async function deleteScript(id) {
    try{
        await destroy(`scripts/${id}`);
    } catch (e) {
        throw e;
    }
}

async function changePassword(passwords) {
    try{
        const res = await post(`users/change-password`, passwords);
        return res;
    } catch (e) {
        throw e;
    }
}

async function getRepoUrls(filter = {}) {
    try{
        let queryString = '';
        if (filter.status) queryString = `?status=${encodeURIComponent(filter.status)}`;
        else if (filter.url) queryString = `?url=${encodeURIComponent(filter.url)}`;
        else if (filter.tag)  queryString = `?tag=${encodeURIComponent(filter.tag)}`;
        const { data } = await get(`repo-urls${queryString}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function getRepoUrl(id) {
    try{
        const { data } = await get(`repo-urls/${id}`);
        return data;
    } catch (e) {
        throw e;
    }
}

async function saveRepoUrl(repoUrl) {
    try{
        const res = await post(`repo-urls`, repoUrl);
        return res;
    } catch (e) {
        throw e;
    }
}

async function saveRepoUrlsBulk(bulkRequest) {
    try{
        const res = await post(`repo-urls/bulk`, bulkRequest);
        return res;
    } catch (e) {
        throw e;
    }
}

async function modifyRepoUrl(repoUrl, id) {
    try{
        const res = await put(`repo-urls/${id}`, repoUrl);
        return res;
    } catch (e) {
        throw e;
    }
}

async function deleteRepoUrl(id) {
    try{
        await destroy(`repo-urls/${id}`);
    } catch (e) {
        throw e;
    }
}

async function getAllLicenses() {
    try{
        const from = 0;
        const limit = 1000;

        const data  = await get(`licenses?from=${from}&limit=${limit}&osiApproved=true`);

        return data;
    } catch (e) {
        throw e;
    }
}


async function getAllLicenseNames() {

    //console.log(licenseMap);

    if (licenses.length > 0) return licenses;

    try{
        const { data } = await getAllLicenses();
        
        data.forEach(item => {
            licenses.push(item.shortName);
        })
        
    } catch (e) {
        throw e;
    }

    return licenses;
}