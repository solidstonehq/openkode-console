import axios from 'axios';

const TOKEN_KEY = 'auth-token';
const KEY = 'user-role';
const AUTHOR_ID_KEY = 'author-id';
const API_ROUTE = '/api';

const ADMIN_API_SERVER1 = 'https://www.openkode.io/proxy'
const CMS_API_SERVER1  = 'https://www.openkode.io/proxy'

const ADMIN_API_SERVER = 'http://localhost:9092'
const CMS_API_SERVER   = 'http://localhost:9092'      //'http://192.168.186.77:9092'

//Routes for which order by id need to be excluded
const EXCLUDE_ROUTES = ['users', 'useractivities/activity']

export {
    ADMIN_API_SERVER,
    get,
    head,
    post,
    put,
    patch,
    destroy,
    postFormData,
    buildWhereFilter,
    buildOptions,
    getToken,
    isAuthenticated,
    getUserRole,
    getAuthorId,
    getResponseContent,
    authenticate
};

function getDefaultHeaders(authenticate = true) {
    return {
        'pragma': 'no-cache',
        // 'Authorization': `Bearer ${getToken()}`
        ...(authenticate && {'Authorization': `Bearer ${getToken()}`})
    };
}

function getUrl(route, options) {
    if (route.startsWith('/')) {
        route = route.slice(1)
    }

    options = options ? buildOptions(options) : ''

    console.log(`${ADMIN_API_SERVER}${API_ROUTE}/${route}${options}`);

    return `${ADMIN_API_SERVER}${API_ROUTE}/${route}${options}`
}

function getCmsUrl(route, options) {
    if (route.startsWith('/')) {
        route = route.slice(1)
    }

    options = options ? buildOptions(options) : ''

    console.log(`${CMS_API_SERVER}${API_ROUTE}/${route}${options}`);

    return `${CMS_API_SERVER}${API_ROUTE}/${route}${options}`
}

async function postFormData(route, payload, options) {
    try {
        let response = await axios.post(getUrl(route, options), payload , {
            headers: {
                 ...getDefaultHeaders(),
                'Content-Type': 'multipart/form-data',
                'Accept': 'application/json'
            }
        })

        return handleSuccess({ response }) 
    } catch (e) {
        return handleError({ error: e });
    }
}

async function authenticate(credentials) {
    try {
        let response = await axios.post(getCmsUrl('users/authenticate'), credentials, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            }
        })
       
        return handleSuccess({ response }) 

    } catch (e) {
        return e.response;        
    }
}

async function post(route, payload, options, authenticate = true) {
    try {
        let response = await axios.post(getUrl(route, options), payload , {
            headers: {
                 ...getDefaultHeaders(authenticate),
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            }
        })
       
        return handleSuccess({ response }) 

    } catch (e) {
         return handleError({ error: e });
    }
}

async function put(route, payload, options, authenticate = true) {
    try {
        let response = await axios.put(getUrl(route, options), payload , {
            headers: {
                 ...getDefaultHeaders(authenticate),
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        })
        
        return handleSuccess({ response }) 

    } catch (e) {
        return handleError({ error: e });
    }
}

async function patch(route, payload) {
    try {
        let response = await fetch(getUrl(route), {
            method: 'PATCH',
            headers: {
                ...getDefaultHeaders(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        let data = await getResponseContent(route, response);
        return response.ok ? handleSuccess({ response, data }) : handleError({ response, data });
    } catch (e) {
        return handleError({ error: e });
    }
}

async function destroy(route, where) {
    let options = { queryParams: { where: formatWhere(where) } };

    try {
        let response = await fetch(getUrl(route, options), {
            method: 'DELETE',
            headers: getDefaultHeaders()
        });

        let data = await getResponseContent(route, response);
        return response.ok ? handleSuccess({ response, data }) : handleError({ response, data });
    } catch (e) {
        return handleError({ error: e });
    }
}

async function get(route, options, authenticate = true) {
    try {
        
        let url = authenticate 
                    ? getUrl(route, options, authenticate)
                    : getCmsUrl(route, options);

        let response = await axios.get(url, {
            headers: {
                 ...getDefaultHeaders(authenticate),
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            }
        })
       
        return handleSuccess({ response }) 

    } catch (e) {
        return handleError({ error: e });
    }
}

async function head(route) {
    try {
        let response = await fetch(getUrl(route), {
            method: 'HEAD',
            headers: {
                ...getDefaultHeaders()
            }
        });

        return response.status === 200;
    } catch (e) {
        return handleError({ error: e });
    }
}


function getToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

// True when a token is stored and, if it is a JWT, has not expired. The backend still checks it on every call.
function isAuthenticated() {
    if (!global.window || !global.window.sessionStorage) return false;

    const token = sessionStorage.getItem(TOKEN_KEY);
    if (!token) return false;

    const parts = token.split('.');
    if (parts.length === 3) {
        try {
            const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
            if (payload.exp && payload.exp * 1000 < Date.now()) return false;
        } catch (e) {
            // Not a readable JWT: treat it as an opaque token.
        }
    }

    return true;
}

function getUserRole() {
    if (global.window && global.window.sessionStorage) {
        return sessionStorage.getItem(KEY);
    }
}

function getAuthorId() {
    if (global.window && global.window.sessionStorage) {
        return sessionStorage.getItem(AUTHOR_ID_KEY);
    }
}

function buildQuery(queryParams = {}) {
    return Object.keys(queryParams).filter((k) => {
        if (queryParams[k] && typeof queryParams[k] === 'object') {
            return !!Object.values(queryParams[k]).length;
        }

        return queryParams[k] != null;
    }).map((k) => {
        let value = queryParams[k];
        if (queryParams && typeof queryParams[k] === 'object') {
            value = JSON.stringify(queryParams[k]);
        }

        return `${encodeURIComponent(k)}=${encodeURIComponent(value)}`;
    }).join('&');
}

function buildWhereFilter(options) {
    return formatWhere(options);
}

function formatWhere(options) {
    if (!(options && options.where))
        return;

    if (!Array.isArray(options.where)) {
        if (typeof options.where !== 'object')
            throw new Error('dataService: expected argument \'where\' to be an array or an object.');

        options.where = [options.where];
    }

    let conditions = options.where.map(condition => {
        if (condition && typeof condition === 'object' && 'search' in condition) {
            if (!condition.search)
                return; // remove empty searches just in case

            if (!options.searchFields)
                throw new Error('dataService: search condition requires searchFields option');

            if (!Array.isArray(options.searchFields))
                options.searchFields = [options.searchFields];

            let fields = options.searchFields.map(field => {
                let searchField = {};

                // Manually escape backslashes so loopback doesn't blow up
                let searchValue = condition.search.replace(/([{}()+^$\\])/g, '\\$1');


                searchField[field] = { regexp: `/${searchValue}/i` };
                return searchField;
            });

            return { or: fields };
        }

        return condition;

    }).filter(condition => condition);

    if (conditions.length)
        return { 'and': conditions };
}

function buildOptions(options) {
    let queryString = '';

    if (options) {
        options.queryParams = options.queryParams || {};

        if (options.filter) {
            // remove searchFields key from filter sent to API
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            let { searchFields, includeFields, excludeFields, ...filter } = options.filter;

            let fields;

            if (includeFields) {
                fields = getFields(includeFields);
            } else if (excludeFields) {
                fields = getFields(excludeFields, false);
            }

            options.queryParams.filter = {
                ...filter,
                where: formatWhere(options.filter),
                fields,
                ...options.queryParams.filter
            };
        }

        if (options.queryParams) {
            queryString = buildQuery(options.queryParams);
            queryString = queryString.length ? `?${queryString}` : '';
        }
    }

    return queryString;
}

function getFields(input, include = true) {
    if (!Array.isArray(input)) {
        if (typeof input == 'string')
            input = [input];
        else
            throw new Error('fields must be a string or an array of strings');
    }

    let fields = {};

    input.forEach(field => fields[field] = include);

    return fields;
}

async function handleSuccess({ response, data }) {
    console.log(response)
    switch (response.status) {
        case 200:
            return {
                response,
                status: response.status,
                data: response.data
            };
        default:
            return response;
    }
}

async function handleError({ response, data, error }) {
    console.log(error);

    if (error?.name === 'NetworkError') {
        throw error;
    }
    
    switch (error && error.response && error.response.status) {
        case 417:
            window.location = '/license-agreement';
            throw error;
        case 401:
            window.location = '/login-page';
            throw error;
        default:
            let err;

            if (error) {
                err = error;

            } else {
                err = new Error(response.statusText);

                err.status = err.status || response.status;
                throw err;
            }
          
           throw err;
    }
}

async function getResponseContent(route, response) {
    let content;

    if (response) {
        let contentType = response.headers['content-type'];

        if (contentType && contentType.includes('application/json')) {
            content = JSON.parse(content);
        }

        return content;
    }
}
