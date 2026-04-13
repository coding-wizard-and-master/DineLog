import { createContext, useState } from "react";

export const RestaurantsContext = createContext();

export const RestaurantsProvider = props => {

    const [restaurants, setRestaurants] = useState([]);
    const [selectedRestaurant, setSelectedRestaurant] = useState([]);

    const addRestaurants = restaurant => {
        setRestaurants([...restaurants, restaurant]);
    };
    return (
        <RestaurantsContext.Provider 
            value={{ 
                restaurants, 
                setRestaurants, 
                addRestaurants,
                selectedRestaurant,
                setSelectedRestaurant 
            }}>
            {props.children}
        </RestaurantsContext.Provider>
    )
};