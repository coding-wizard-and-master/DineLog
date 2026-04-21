const express = require('express');
const router = express.Router();
const db = require('../db');

// get all restaurants
router.get('/', async (req, res) => {
    try {
        const restaurantRatingsData = await db.query(
            `select * from restaurants left join (select restaurant_id, COUNT(*), TRUNC(AVG(rating),1) as average_rating from reviews group by restaurant_id) reviews on restaurants.id = reviews.restaurant_id`
        );
        res.status(200).json({
            status: 'success',
            results: restaurantRatingsData.rows.length,
            data: {
                restaurants: restaurantRatingsData.rows,
            },
        }); 
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }   
});

// get a restaurant
router.get('/:id', async(req, res) => {
    console.log(req.params.id);
    try {
        const restaurant = await db.query(
            `SELECT * FROM restaurants 
             LEFT JOIN (SELECT restaurant_id, COUNT(*), TRUNC(AVG(rating),1) as average_rating 
             FROM reviews GROUP BY restaurant_id) reviews 
             ON restaurants.id = reviews.restaurant_id WHERE id = $1`, [req.params.id]
        );
        const reviews = await db.query('SELECT * FROM reviews WHERE restaurant_id = $1', [req.params.id]);
        res.status(200).json({
            status: 'success',
            data: {
                restaurant: restaurant.rows[0],
                reviews: reviews.rows,
            },
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
});

// create a restaurant
router.post('/', async(req, res) => {
    console.log(req.body);

    try {
        const results = await db.query('INSERT INTO restaurants (name, location, price_range) VALUES ($1, $2, $3) RETURNING *', [req.body.name, req.body.location, req.body.price_range]);
        res.status(201).json({
            status: 'success',
            data: {
                restaurant: results.rows[0],
            },
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
     
});

// update a restaurant
router.put('/:id', async (req, res) => {
    console.log(req.params.id);
    console.log(req.body);

    try {
        const results = await db.query('UPDATE restaurants SET name = $1, location = $2, price_range = $3 WHERE id = $4 returning *', [req.body.name, req.body.location, req.body.price_range, req.params.id]);
        console.log(results);
        res.status(200).json({
            status: 'success',
            data: {
                restaurant: results.rows[0],
            },
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
});

// delete a restaurant
router.delete('/:id', async (req, res) => {
    console.log(req.params.id);
    try {
        await db.query('DELETE FROM reviews WHERE restaurant_id = $1', [req.params.id]);
        await db.query('DELETE FROM restaurants WHERE id = $1', [req.params.id]);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
});

// create a review
router.post('/:id/addReview', async (req, res) => {
    console.log(req.params.id);
    console.log(req.body);

    try {
        const newReview = await db.query('INSERT INTO reviews (restaurant_id, name, review, rating) VALUES ($1, $2, $3, $4) RETURNING *', [req.params.id, req.body.name, req.body.review, req.body.rating]);
        console.log(newReview);
        res.status(201).json({
            status: 'success',
            data: {
                review: newReview.rows[0],
            },
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
});

module.exports = router;
