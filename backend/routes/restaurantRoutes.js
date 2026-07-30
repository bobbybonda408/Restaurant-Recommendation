import express from 'express';
import {
  searchRestaurants,
  getRestaurantById,
  getAllRestaurants,
  getCuisines,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from '../controllers/restaurantController.js';

const router = express.Router();

// Search routes
router.get('/search', searchRestaurants);
router.get('/cuisines', getCuisines);

// CRUD routes
router.get('/', getAllRestaurants);
router.get('/:id', getRestaurantById);
router.post('/', createRestaurant);
router.put('/:id', updateRestaurant);
router.delete('/:id', deleteRestaurant);

export default router;