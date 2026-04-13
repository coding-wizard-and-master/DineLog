import React from 'react';
import StarRating from './StarRating';

const Reviews = ({ reviews }) => {
    return (
        <div className="row-cols-3 mb-2">
            {reviews && reviews.map(review => (
                <div key={review.id} className="review-card">
                    <div className="review-card-header">
                        <span className="reviewer-name">
                            <span className="reviewer-avatar">
                                {review.name ? review.name[0].toUpperCase() : "?"}
                            </span>
                            {review.name}
                        </span>
                        <span><StarRating rating={review.rating} /></span>
                    </div>
                    <div className="review-card-body">
                        <p>{review.review}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Reviews;