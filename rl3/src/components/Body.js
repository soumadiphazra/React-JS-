import React, { useEffect, useState } from "react";
import { resObj } from "../data/resturantData";
import ResturantCard from "./Resturant";
let res;
const Body = () => {

    const [resList, setResObj] = useState([]);
    const [filteredList, setFilteredList] = useState([]);
    const [search, setSearch] = useState("");
    useEffect(() => {
        const data = handleFatchData();
    }, [])

    const handleFatchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.5753931&lng=88.47979029999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        const res = json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
        setResObj(res);
        setFilteredList(res);
    }

    return (
        <div className="body">
            <div className="search">
                <input type="text" className="search-box" placeholder="Search" value={search} onChange={(e) => { setSearch(e.target.value); }} />
                <button className="search-btn" onClick={() => {
                    console.log("clicked");
                    let fgggg = resList.filter((res) => res.info.name.toLowerCase().includes(search.toLocaleLowerCase()));
                    setFilteredList(fgggg);
                }}>Search</button>
            </div>
            <div className="filter">
                <button className="filter-btn"
                    onClick={() => {
                        res = resList.filter((res) => res.info.avgRating > 4.3);
                        setResObj(res);
                    }}
                >Fast Delivery</button>
            </div>
            <div className="resturant-container">
                {
                    filteredList?.map((res) => {
                        if (!res?.info) return null; // Skip rendering if info is missing
                        return <ResturantCard key={res.info.id} resName={res.info} />;
                    })
                }
            </div>
        </div>
    );
};

export default Body;