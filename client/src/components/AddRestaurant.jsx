import RestaurantFinder from "../apis/RestaurantFinder";
import { useState } from "react";
import { useContext } from "react";
import { RestaurantsContext } from "../context/RestaurantsContext";

const AddRestaurant = () => {
    const { addRestaurants } = useContext(RestaurantsContext);
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [priceRange, setPriceRange] = useState(1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await RestaurantFinder.post("/", {
                name,
                location,
                price_range: priceRange,
            });
            addRestaurants(response.data.data.restaurant);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="add-container">
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={(e) => setName(e.target.value)} placeholder="Name" value={name} />
                <input type="text" onChange={(e) => setLocation(e.target.value)} placeholder="Location" value={location} />
                <select defaultValue="1" onChange={(e) => setPriceRange(e.target.value)} value={priceRange}>
                    <option value="1">$</option>
                    <option value="2">$$</option>
                    <option value="3">$$$</option>
                    <option value="4">$$$$</option>
                    <option value="5">$$$$$</option>
                </select>
                <button type="submit" className="btn">Add</button>
            </form>
        </div>
    );
};

export default AddRestaurant;