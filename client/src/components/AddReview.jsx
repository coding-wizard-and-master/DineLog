
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import RestaurantFinder from '../apis/RestaurantFinder';

const AddReview = ({ onReviewAdded }) => {
    const { id } = useParams();
    const [name, setName] = useState('');
    const [rating, setRating] = useState(1);
    const [body, setBody] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await RestaurantFinder.post(`/${id}/addReview`, {
                name,
                review: body,
                rating,
            });
            onReviewAdded(response.data.data.review);
            setName('');
            setRating(1);
            setBody('');
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="mb-2">
            <form onSubmit={handleSubmit}>
                <div className="review-form-row">
                    <div className="review-form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            id="name"
                            placeholder="Name"
                            type="text"
                        />
                    </div>
                    <div className="review-form-group">
                        <label htmlFor="rating">Rating</label>
                        <select
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                            id="rating"
                        >
                            <option disabled value="">Rating</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </div>
                </div>
                <div className="review-form-group">
                    <label htmlFor="body">Review</label>
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        id="body"
                        placeholder="Write your review..."
                        rows="3"
                    />
                </div>
                <button type="submit" className="btn">Submit</button>
            </form>
        </div>
    );
};

export default AddReview;