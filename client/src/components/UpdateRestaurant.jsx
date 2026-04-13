import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { RestaurantsContext } from '../context/RestaurantsContext';
import RestaurantFinder from '../apis/RestaurantFinder';
import { useNavigate } from 'react-router-dom';

const UpdateRestaurant = (props) => {
    const { id } = useParams();
    const { restaurants } = useContext(RestaurantsContext);

    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [priceRange, setPriceRange] = useState(1);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            const response = await RestaurantFinder.get(`/${id}`);
            console.log(response);
            setName(response.data.data.restaurant.name);
            setLocation(response.data.data.restaurant.location);
            setPriceRange(response.data.data.restaurant.price_range);
        };

        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await RestaurantFinder.put(`/${id}`, {
                name,
                location,
                price_range: priceRange,
            });
            navigate('/');
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <form className="update-form" onSubmit={handleSubmit}>
                <div className="update-form-group">
                    <label htmlFor="name">Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} id="name" type="text" placeholder="Restaurant Name" />
                </div>
                <div className="update-form-group">
                    <label htmlFor="location">Location</label>
                    <input value={location} onChange={(e) => setLocation(e.target.value)} id="location" type="text" placeholder="Restaurant Location" />
                </div>
                <div className="update-form-group">
                    <label htmlFor="price_range">Price Range</label>
                    <select onChange={(e) => setPriceRange(e.target.value)} id="price_range" value={priceRange}>
                        <option value="1">$</option>
                        <option value="2">$$</option>
                        <option value="3">$$$</option>
                        <option value="4">$$$$</option>
                        <option value="5">$$$$$</option>
                    </select>
                </div>
                <button type="submit" className="btn">Save Changes</button>
            </form>
        </div>
    );
};

export default UpdateRestaurant;