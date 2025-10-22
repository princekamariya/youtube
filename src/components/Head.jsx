import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { getSearchAPI, YOUTUBE_SEARCH_API } from "../utils/constant";
import { cacheResults } from "../utils/searchSlice";
import { addSearchResuls } from "../utils/dataSlice";
import { Link } from "react-router-dom";

function Head() {
    const [searchQuery, setSearchQuery] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [suggestions, setSuggestions] = useState([]);

    const searchCache = useSelector((store) => store.search);

    const dispatch = useDispatch();

    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchCache[searchQuery]) {
                setSuggestions(searchCache[searchQuery]);
            } else {
                getSearchSuggestions();
            }
        }, 200);

        return () => {
            clearTimeout(timer);
        };
    }, [searchQuery]);

    const getSearchSuggestions = async () => {
        const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
        const json = await data.json();
        setSuggestions(json[1]);
        dispatch(
            cacheResults({
                [searchQuery]: json[1],
            })
        );
    };

    const toggleMenuHandler = () => {
        dispatch(toggleMenu());
    };

    const handleSearch = async () => {
        if (!searchQuery) return;

        const searchAPI = getSearchAPI(searchQuery);
        const data = await fetch(searchAPI);
        const json = await data.json();
        dispatch(addSearchResuls(json.items));
    };

    return (
        <div className="grid grid-flow-col p-5 m-2 shadow-lg">
            <div className="flex items-center col-span-1 space-x-4">
                <img
                    className="h-6 cursor-pointer"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1200px-Hamburger_icon.svg.png"
                    alt="menu"
                    onClick={toggleMenuHandler}
                />
                <img
                    className="h-8 cursor-pointer"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017.svg.png"
                    alt="youtube_logo"
                />
            </div>

            <div className="col-span-10 flex items-center justify-center relative">
                <input
                    type="text"
                    className="border border-gray-400 rounded-l-full px-4 py-1 w-1/2 focus:outline-none"
                    placeholder="Search"
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setShowSuggestions(false)}
                />
                <Link>
                    <button
                        className="border border-gray-400 rounded-r-full px-4 py-1 bg-gray-100 hover:bg-gray-200 cursor-pointer"
                        onClick={handleSearch}
                    >
                        Search
                    </button>
                </Link>
                {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute top-full right-[28%] mt-2 w-1/2 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
                        <ul>
                            {suggestions.map((suggestion) => (
                                <li
                                    key={suggestion}
                                    className="py-2 px-4 cursor-pointer hover:bg-gray-100 flex items-center gap-2"
                                >
                                    🔍 {suggestion}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div className="col-span-1">
                <img
                    className="h-8"
                    src="https://w7.pngwing.com/pngs/178/595/png-transparent-user-profile-computer-icons-login-user-avatars-thumbnail.png"
                    alt="user_icon"
                />
            </div>
        </div>
    );
}

export default Head;
