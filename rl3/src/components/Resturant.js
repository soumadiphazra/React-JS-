const ResturantCard = (props) => {
    console.log(props.resName);

    const { name,
        cuisines,
        costForTwo,
        avgRating } = props.resName;
    return (
        <div className="resturant-card" style={{ backgroundColor: "#ccc9c9" }}>
            <img className="resturant-card-logo" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEuitZfwspntQZO9I8YhBjI1mSW1xCFBqcbw&s" />
            <h3>{name}</h3>
            <h4>{costForTwo}</h4>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating}</h4>
        </div>
    )
};

export default ResturantCard