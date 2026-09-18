import React from 'react';
import { useRouter } from 'next/router';
import { useState  } from 'react';
import { SearchKeyWords } from '../../services/constants'

const Search = () => {
    const router = useRouter();
    const [searchValue, setSearchValue] = useState('');

    const handleSearch = () => {
        router.push({
                    pathname: `${router.pathname}`,
                    query: { 
                        search: searchValue,
                         page: 1,
                         ...(router.query.tag && { 'tag': encodeURI(router.query.tag)}),
                         ...(router.query.dynamicTag && { 'dynamicTag': router.query.dynamicTag})
                         },
                  });
    }

    return (
        <>
            <div className="main-search-form">
                <div className="container">
                    <div className=" pt-50 pb-50 ">
                        <div className="row mb-20">
                            <div className="col-12 align-self-center main-search-form-cover m-auto">
                                <p className="text-center">
                                    <span className="search-text-bg">Search</span>
                                </p>
                                <form  onSubmit={() => handleSearch()} className="search-header">
                                    <div className="input-group w-100">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search stories"
                                            onChange={(event) => setSearchValue(event.currentTarget.value)}
                                            value={searchValue}
                                        />
                                        <div className="input-group-append">
                                            <button
                                                className="btn btn-search bg-white"
                                                type="submit"
                                            >
                                                <i className="elegant-icon icon_search"></i>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="row mt-80 text-center">
                            <div className="col-12 font-small suggested-area">
                                <h5 className="suggested font-heading mb-20 text-muted">
                                    {" "}
                                    <strong>Suggested keywords:</strong>
                                </h5>
                                <ul className="list-inline d-inline-block">
                                {SearchKeyWords.map((keyword) => (
                                    <li className="list-inline-item" key={keyword}>
                                       {keyword}
                                    </li> 
                                ))}
                                </ul>                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default Search;