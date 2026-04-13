import { useEffect, useContext} from "react";
import RestaurantFinder from "../apis/RestaurantFinder";
import { RestaurantsContext } from "../context/RestaurantsContext";
import { useNavigate } from "react-router-dom";
import StarRating from "./StarRating";

const RestaurantList = (props) => {

    const { restaurants, setRestaurants } = useContext(RestaurantsContext);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await RestaurantFinder.get("/");
                setRestaurants(response.data.data.restaurants);
            } catch (err) {
                console.log(err);
            }
        };
        fetchData();
    }, []);

    const handleUpdate = (e, id) => {
        e.stopPropagation();
        navigate(`/restaurants/${id}/update`);
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        try {
            await RestaurantFinder.delete(`/${id}`);
            setRestaurants(restaurants.filter(restaurants => restaurants.id !== id));
        } catch (err) {
            console.log(err);
        }  
    };

    const handleRestaurantSelect = (id) => {
        navigate(`/restaurants/${id}`);
    };

    const renderRating = (restaurant) => {
        if (!restaurant.count) {
            return <span className="rating-text">0 reviews</span>;
        }
        return (
            <>
                <StarRating rating={restaurant.average_rating} />
                <span className="rating-text">{restaurant.count ? `(${restaurant.count})` : "(0)"}</span>
            </>
        );
    };

    return (
        <div className="restaurant-list">
            <table className="table">
                <thead>
                    <tr className="table-row">
                        <th>Restaurant</th>
                        <th>Location</th>
                        <th>Price Range</th>
                        <th>Rating</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {restaurants && restaurants.map(restaurant => {
                        return (
                            <tr onClick={() => handleRestaurantSelect(restaurant.id)} key={restaurant.id}>
                                <td>{restaurant.name}</td>
                                <td>{restaurant.location}</td>
                                <td>{"$".repeat(restaurant.price_range)}</td>
                                <td>{renderRating(restaurant)}</td>
                                <td><button onClick={(e) => handleUpdate(e, restaurant.id)} className="update-button">Update</button></td>
                                <td><button onClick={(e) => handleDelete(e, restaurant.id)} className="delete-button">Delete</button></td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default RestaurantList;