import Restaurant from '../models/Restaurant.js';
import { enrichRestaurant, resolveCoordinates } from '../utils/distance.js';

export const searchRestaurants = async (req, res) => {
  try {
    const { location, cuisine, minRating, priceRange } = req.query;

    if (!location || !location.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Location is required. Enter a city, area, ZIP code, or address.',
      });
    }

    const searchCoords = resolveCoordinates(location);
    const searchTerm = location.trim();

    const filter = {}
    filter.$or = [
        { city: { $regex: searchTerm, $options: 'i' } },
        { area: { $regex: searchTerm, $options: 'i' } },
        { zipCode: { $regex: searchTerm, $options: 'i' } },
        { address: { $regex: searchTerm, $options: 'i' } },
        { name: { $regex: searchTerm, $options: 'i' } },
      ]

    if (cuisine) {
      filter.cuisine = { $regex: cuisine, $options: 'i' };
    }

    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }

    if (priceRange) {
      filter.priceRange = {$gte: Number(priceRange) };
    }

    let restaurants = await Restaurant.find();

    if (restaurants.length !== 0 || !(cuisine) || !(priceRange) || !(minRating)) {
      restaurants = await Restaurant.find(filter);
      console.log(restaurants);
    }

    const enriched = restaurants
      .map((r) => enrichRestaurant(r.toObject(), searchCoords))
      .sort((a, b) => a.distanceKm - b.distanceKm);

    res.json({
      success: true,
      count: enriched.length,
      searchLocation: location,
      coordinates: searchCoords,
      data: enriched,
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search restaurants',
      error: error.message,
    });
  }
};

export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    const { lat, lng } = resolveCoordinates(restaurant.city);
    const enriched = enrichRestaurant(restaurant.toObject(), { lat, lng });

    res.json({
      success: true,
      data: enriched,
    });
  } catch (error) {
    console.error('Get restaurant error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch restaurant details',
      error: error.message,
    });
  }
};

export const getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ rating: -1 });
    const defaultCoords = resolveCoordinates('Vishakapatnam');

    const enriched = restaurants.map((r) =>
      enrichRestaurant(r.toObject(), defaultCoords)
    );

    res.json({
      success: true,
      count: enriched.length,
      data: enriched,
    });
  } catch (error) {
    console.error('Get all error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch restaurants',
      error: error.message,
    });
  }
};

export const getCuisines = async (req, res) => {
  try {
    const cuisines = await Restaurant.distinct('cuisine');
    res.json({
      success: true,
      data: cuisines.sort(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cuisines',
      error: error.message,
    });
  }
};

// Create Restaurant
export const createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);

    res.status(201).json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Failed to create restaurant',
      error: error.message,
    });
  }
};

// Update Restaurant
export const updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    res.json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Failed to update restaurant',
      error: error.message,
    });
  }
};

// Delete Restaurant
export const deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(
      req.params.id
    );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    res.json({
      success: true,
      message: 'Restaurant deleted successfully',
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Failed to delete restaurant',
      error: error.message,
    });
  }
};
