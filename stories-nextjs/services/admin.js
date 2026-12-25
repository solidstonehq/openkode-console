import { destroy, get, getToken, post, postFormData, put } from './dataService';
import { encrypt } from './crypto';

// API routes
const ARTICLES = 'articles';
const AUTHORS = 'authors';
const PAGES = 'pages';
const USERS = 'users';
const NEWSLETTERS = 'newsletters';
const SUBSCRIPTIONS = 'subscriptions';
const CONTACTS = 'contacts';
const PROJECTS = 'projects';
const TWEETS = 'tweets';
const BLOCK_SETTINGS = 'block-settings';
const SCRIPTS = 'scripts';
const REPO_URLS = 'repo-urls';
const LICENSES = 'licenses';
const FILE_STORE_IMAGES = 'file-store/images';
const IMAGES = 'images';
const CONTENT = 'content';
const EVENTS = 'events';
const TASKS = 'tasks'

const TOKEN_KEY = 'auth-token';
const USER_ROLE_KEY = 'user-role';
const AUTHOR_ID_KEY = 'author-id';
const USERNAME_KEY = 'username-key'

//Cache
const categoryMap = new Map();
const licenses = [];

let categories, authors

// Static lookups
export const getStatus = async () => ['draft', 'review', 'approved', 'scheduled-approval', 'published', 'delete', 'deleted']

export const getEventTypes = async () => ['CONFERENCE', 'MEETUP', 'WORKSHOP', 'HACKATHON', 'WEBINAR']

export const getEventModes = async () => ['ONLINE', 'INPERSON', 'HYBRID']

export const getPaymentModes = async () => ['FREE', 'PAID', 'HYBRID']

export const getRole = async () => ['ADMIN', 'EDITOR', 'USER', 'AUTHOR', 'STAFF']

export const getTemplates = () => [
    {
        value: 'general',
        label: 'General'
    }
]

export const getCategories = async () => {
    if (categories) return categories;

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

    return categories;
}

export const getCategoryMap = async () => {
    if (categoryMap.size > 0) return categoryMap;

    categoryMap.set('article', 'Article')

    return categoryMap;
}

// Auth
export const authenticate = (credentials) => post(`${USERS}/authenticate`, credentials);

export const changePassword = (passwords) => post(`${USERS}/change-password`, passwords);

export const login = async (emailId, password) => {
    const encryptedData = encrypt(password);

    const credentials = {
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

    if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
        sessionStorage.setItem(USER_ROLE_KEY, role);
    }
}

export const logout = async () => {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_ROLE_KEY);
    sessionStorage.removeItem(AUTHOR_ID_KEY);
    window.location = '/login-page';
}

// Images
export const uploadImage = async (files, type = 'posts') => {
    const bodyFormData = new FormData();
    bodyFormData.append('file', files);

    const { data } = await post(`${FILE_STORE_IMAGES}/${type}`, bodyFormData);
    return data;
}

// Articles
export const getArticle = async (id) => (await get(`${ARTICLES}/${id}`)).data;
export const saveArticle = (article) => post(ARTICLES, article);
export const modifyArticle = (article, id) => put(`${ARTICLES}/${id}`, article);
export const deleteArticle = (id) => destroy(`${ARTICLES}/${id}`);

export const getArticles = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.title)  queryString += `&title=${filter.title}`
    if (filter.author) queryString += `&author=${filter.author}`
    if (filter.category) queryString += `&category=${filter.category}`
    if (filter.status) queryString += `&status=${filter.status}`

    return (await get(`${ARTICLES}?${queryString}`)).data;
}

// Authors
const clearAuthorCache = () => {
    authors = [];
}

export const getAuthors = async (from, limit) => (await get(`${AUTHORS}?from=${from}&limit=${limit}`)).data;
export const getAuthor = async (id) => (await get(`${AUTHORS}/${id}`)).data;

export const modifyAuthor = async (author, id) => {
    const res = await put(`${AUTHORS}/${id}`, author);
    clearAuthorCache();
    return res;
}

export const saveAuthor = async (author) => {
    const res = await post(AUTHORS, author);
    clearAuthorCache();
    return res;
}

export const getAuthorOptions = async () => {
    if (authors && authors.length > 0) return authors;

    const { data } = await get(`${AUTHORS}?from=0&limit=100`);
    authors = data.items.map(author => ({ value: author.id, label: author.name }));

    return authors;
}

// Pages
export const getPages = async () => (await get(PAGES)).data;
export const getPage = async (id) => (await get(`${PAGES}/${id}`)).data;
export const savePage = (page) => post(PAGES, page);
export const modifyPage = (page, id) => put(`${PAGES}/${id}`, page);

// Users
export const getUsers = async (from, limit) => (await get(`${USERS}?from=${from}&limit=${limit}`)).data;
export const getUser = async (id) => (await get(`${USERS}/${id}`)).data;
export const saveUser = (user) => post(USERS, user);
export const modifyUser = (user, id) => put(`${USERS}/${id}`, user);

export const getUserOptions = async (role) => {
    const { data } = await get(`${USERS}?role=${role}&from=0&limit=100`);
    return data.items.map(user => ({ value: user.id, label: user.name }));
}

// Newsletters
export const getNews = async () => (await get(NEWSLETTERS)).data;
export const getNewsLetter = async (id) => (await get(`${NEWSLETTERS}/${id}`)).data;
export const saveNews = (news) => post(NEWSLETTERS, news);
export const modifyNews = (news, id) => put(`${NEWSLETTERS}/${id}`, news);

// Subscriptions
export const getSubscribers = async (from, limit) => (await get(`${SUBSCRIPTIONS}?from=${from}&limit=${limit}`)).data;
export const getSubscriber = async (id) => (await get(`${SUBSCRIPTIONS}/${id}`)).data;
export const saveSubscriber = (subscriber) => post(SUBSCRIPTIONS, subscriber);
export const modifySubscriber = (subscriber, id) => put(`${SUBSCRIPTIONS}/${id}`, subscriber);

// Contacts
export const getContact = async (id) => (await get(`${CONTACTS}/${id}`)).data;
export const saveContact = (contact) => post(CONTACTS, contact);
export const modifyContact = (contact, id) => put(`${CONTACTS}/${id}`, contact);

export const getContacts = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.name)    queryString += `&name=${encodeURIComponent(filter.name)}`
    if (filter.email)   queryString += `&email=${encodeURIComponent(filter.email)}`
    if (filter.company) queryString += `&company=${encodeURIComponent(filter.company)}`
    if (filter.city)    queryString += `&city=${encodeURIComponent(filter.city)}`
    if (filter.tags)    queryString += `&tags=${encodeURIComponent(filter.tags)}`

    return (await get(`${CONTACTS}?${queryString}`)).data;
}

// Projects
export const getProject = async (id) => (await get(`${PROJECTS}/${id}`)).data;
export const saveProject = (project) => post(PROJECTS, project);
export const modifyProject = (project, id) => put(`${PROJECTS}/${id}`, project);
export const deleteProject = (id) => destroy(`${PROJECTS}/${id}`);

export const getProjects = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.title) queryString += `&title=${filter.title}`
    if (filter.slug)  queryString += `&slug=${filter.slug}`
    if (filter.url)   queryString += `&url=${filter.url}`
    if (filter.tags)   queryString += `&tags=${filter.tags}`
    if (filter.status) queryString += `&status=${filter.status}`

    return (await get(`${PROJECTS}?${queryString}`)).data;
}

//project release
export const saveProjectRelease = (projectId, projectRelease) => post(`${PROJECTS}/${projectId}/releases`, projectRelease);
export const deleteProjectRelease = (projectId, id) => destroy(`${PROJECTS}/${projectId}/releases/${id}`);

export const getProjectReleases = async (projectId) => {
    return (await get(`${PROJECTS}/${projectId}/releases`)).data;
}

// Tweets
export const getTweets = async (from, limit) => (await get(`${TWEETS}?from=${from}&limit=${limit}`)).data;
export const getTweet = async (id) => (await get(`${TWEETS}/${id}`)).data;
export const saveTweet = (tweet) => post(TWEETS, tweet);
export const modifyTweet = (tweet, id) => put(`${TWEETS}/${id}`, tweet);
export const deleteTweet = (id) => destroy(`${TWEETS}/${id}`);

// Block settings
export const getSettings = async () => (await get(BLOCK_SETTINGS)).data.items;
export const getSetting = async (id) => (await get(`${BLOCK_SETTINGS}/${id}`)).data;
export const saveSetting = (setting) => post(BLOCK_SETTINGS, setting);
export const modifySetting = (setting, id) => put(`${BLOCK_SETTINGS}/${id}`, setting);
export const deleteSetting = (id) => destroy(`${BLOCK_SETTINGS}/${id}`);

// Scripts
export const getScripts = async () => (await get(SCRIPTS)).data.items;
export const getScript = async (id) => (await get(`${SCRIPTS}/${id}`)).data;
export const saveScript = (script) => post(SCRIPTS, script);
export const modifyScript = (script, id) => put(`${SCRIPTS}/${id}`, script);
export const deleteScript = (id) => destroy(`${SCRIPTS}/${id}`);

// Repo URLs
export const getRepoUrl = async (id) => (await get(`${REPO_URLS}/${id}`)).data;
export const saveRepoUrl = (repoUrl) => post(REPO_URLS, repoUrl);
export const saveRepoUrlsBulk = (bulkRequest) => post(`${REPO_URLS}/bulk`, bulkRequest);
export const modifyRepoUrl = (repoUrl, id) => put(`${REPO_URLS}/${id}`, repoUrl);
export const deleteRepoUrl = (id) => destroy(`${REPO_URLS}/${id}`);

export const getRepoUrls = async (from, limit, filter = {}) => {
    let queryString = `?from=${from}&limit=${limit}`;
    if (filter.status) queryString += `&status=${encodeURIComponent(filter.status)}`;
    else if (filter.url) queryString += `&url=${encodeURIComponent(filter.url)}`;
    else if (filter.tag)  queryString += `&tag=${encodeURIComponent(filter.tag)}`;

    return (await get(`${REPO_URLS}${queryString}`)).data;
}

// Events
export const getEvent = async (id) => (await get(`${EVENTS}/${id}`)).data;
export const saveEvent = (event) => post(EVENTS, event);
export const modifyEvent = (event, id) => put(`${EVENTS}/${id}`, event);
export const deleteEvent = (id) => destroy(`${EVENTS}/${id}`);

// Reads the schema.org Event data (application/ld+json) of the given pages, fetched by the server because browsers can't read other sites.
export const fetchEventDetails = async (urls) => {
    const response = await fetch('/api/fetch-event', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ urls }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data.results;
}

export const getEvents = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.eventType) queryString += `&eventType=${encodeURIComponent(filter.eventType)}`
    if (filter.mode)      queryString += `&mode=${encodeURIComponent(filter.mode)}`
    if (filter.paymentMode) queryString += `&paymentMode=${encodeURIComponent(filter.paymentMode)}`
    if (filter.country)    queryString += `&country=${encodeURIComponent(filter.country)}`
    if (filter.city) queryString += `&city=${encodeURIComponent(filter.city)}`
    if (filter.status)  queryString += `&status=${encodeURIComponent(filter.status)}`
    if (filter.tags)  queryString += `&tags=${encodeURIComponent(filter.tags)}`

    return (await get(`${EVENTS}?${queryString}`)).data;
}

// Gallery
export const getImage = async (id) => (await get(`${IMAGES}/${id}`)).data;
export const saveImage = (imageStore) => post(IMAGES, imageStore);
export const modifyImage = (tags, id) => put(`${IMAGES}/${id}`, tags);
export const deleteImage = (id) => destroy(`${IMAGES}/${id}`);

export const getImages = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.tags)  queryString += `&tags=${encodeURIComponent(filter.tags)}`

    return (await get(`${IMAGES}?${queryString}`)).data;
}

//Content
export const getContent = async (id) => (await get(`${CONTENT}/${id}`)).data;
export const saveContent = (content) => post(CONTENT, content);
export const modifyContent = (content, id) => put(`${CONTENT}/${id}`, content);
export const deleteContent = (id) => destroy(`${CONTENT}/${id}`);

export const importContent = async (file) => {
    const bodyFormData = new FormData();
    bodyFormData.append('file', file);

    return (await postFormData(`${CONTENT}/import`, bodyFormData)).data;
}

export const getContents = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.slug)  queryString += `&slug=${encodeURIComponent(filter.slug)}`
    if (filter.title)  queryString += `&title=${encodeURIComponent(filter.title)}`
    if (filter.url)  queryString += `&url=${encodeURIComponent(filter.url)}`

    return (await get(`${CONTENT}?${queryString}`)).data;
}

// Licenses
export const getAllLicenses = () => get(`${LICENSES}/all?from=0&limit=1000&osiApproved=true`);

export const getAllLicenseNames = async () => {
    if (licenses.length > 0) return licenses;

    const { data } = await getAllLicenses();
    data.forEach(item => {
        licenses.push(item.shortName);
    })

    return licenses;
}

export const getLicenses = async (from, limit, filter = {}) => {
    let queryString = `from=${from}&limit=${limit}`

    if (filter.name) queryString += `&name=${encodeURIComponent(filter.name)}`

    return (await get(`${LICENSES}?${queryString}`)).data;
}
export const getLicense = async (id) => (await get(`${LICENSES}/${id}`)).data;
export const saveLicense = (license) => post(LICENSES, license);
export const modifyLicense = (License, id) => put(`${LICENSES}/${id}`, License);
export const deleteLicense = (id) => destroy(`${LICENSES}/${id}`);

export const generateSitemapTask = () => post(`${TASKS}/generate-sitemap`);
export const reIndexTask = () => post(`${TASKS}/reindex`);