import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { RestaurantsContext } from "../context/RestaurantsContext";
import RestaurantFinder from "../apis/RestaurantFinder";
import { useContext, useState, useEffect } from "react";
import StarRating from "../components/StarRating";
import Reviews from "../components/Reviews";
import AddReview from "../components/AddReview";


const RestaurantDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { selectedRestaurant, setSelectedRestaurant } = useContext(RestaurantsContext);

    const [selectedReviews, setSelectedReviews] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await RestaurantFinder.get(`/${id}`);
                setSelectedRestaurant(response.data.data.restaurant);
                setSelectedReviews(response.data.data.reviews);
            } catch (err) {
                console.log(err);
            }
        };
        
        fetchData();
    }, []);

    return (
        <div className="detail-container">
            {selectedRestaurant && (
                <>
                    <div className="restaurant-hero">
                        <button className="back-link" onClick={() => navigate("/")} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
                            ← Back to restaurants
                        </button>
                        <h1 className="restaurant-name">{selectedRestaurant.name}</h1>
                        <div className="restaurant-rating">
                            <StarRating rating={selectedRestaurant.average_rating} />
                            <span className="rating-text">{selectedRestaurant.average_rating ? parseFloat(selectedRestaurant.average_rating).toFixed(1) : "No ratings"}</span>
                        </div>
                        <div className="restaurant-details">
                            <span>{selectedRestaurant.location}</span>
                        </div>
                    </div>
                    <div className="detail-body">
                        <p className="reviews-section-title">Reviews</p>
                        <Reviews reviews={selectedReviews} />
                        <div className="add-review-container">
                            <h4 className="add-review-title">Add a Review</h4>
                        <AddReview onReviewAdded={(review) => {
                            const updatedReviews = [...selectedReviews, review];
                            setSelectedReviews(updatedReviews);
                            const avg = updatedReviews.reduce((sum, r) => sum + parseFloat(r.rating), 0) / updatedReviews.length;
                            setSelectedRestaurant({ ...selectedRestaurant, average_rating: avg, count: updatedReviews.length });
                        }} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default RestaurantDetailPage;