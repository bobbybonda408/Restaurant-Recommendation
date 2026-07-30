const EARTH_RADIUS_KM = 6371;

export const toRadians = (degrees) => (degrees * Math.PI) / 180;

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
};

export const formatDistance = (distanceKm) => {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
};

// Approximate coordinates for common US cities/areas used in seed data
export const locationCoordinates = {
  'Vishakapatnam': { lat: 40.7128, lng: -74.006 },
  'Gajuwaka': { lat: 40.7831, lng: -73.9712 },
  'Vijayanagaram': { lat: 40.6782, lng: -73.9442 },
  'Hyderabad': { lat: 34.0522, lng: -118.2437 },
  'Jublie Hills': { lat: 34.0928, lng: -118.3287 },
  'Hyderabad': { lat: 37.7749, lng: -122.4194 },
  'Hyderabad': { lat: 41.8781, lng: -87.6298 },
 'Hyderabad': { lat: 30.2672, lng: -97.7431 },
  'Hyderabad': { lat: 47.6062, lng: -122.3321 },
  'Srikakulam': { lat: 25.7617, lng: -80.1918 },
  '10001': { lat: 40.7506, lng: -73.9971 },
  '90210': { lat: 34.0901, lng: -118.4065 },
  '94102': { lat: 37.7793, lng: -122.4193 },
  '60601': { lat: 41.8858, lng: -87.6229 },
  '78701': { lat: 30.2711, lng: -97.7437 },
  'charminar': { lat: 40.7128, lng: -74.006 },
  'Rushikonda': { lat: 40.7549, lng: -73.984 },
};

export const resolveCoordinates = (query) => {
  const normalized = query.trim().toLowerCase();

  if (locationCoordinates[normalized]) {
    return locationCoordinates[normalized];
  }

  for (const [key, coords] of Object.entries(locationCoordinates)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return coords;
    }
  }

  // Default fallback: NYC
  return { lat: 40.7128, lng: -74.006 };
};

export const enrichRestaurant = (restaurant, searchCoords) => {
  const [lng, lat] = restaurant.location.coordinates;
  const distanceKm = calculateDistance(searchCoords.lat, searchCoords.lng, lat, lng);

  return {
    _id: restaurant._id,
    name: restaurant.name,
    rating: restaurant.rating,
    address: restaurant.address,
    image: restaurant.image,
    cuisine: restaurant.cuisine,
    priceRange: restaurant.priceRange,
    city: restaurant.city,
    area: restaurant.area,
    zipCode: restaurant.zipCode,
    description: restaurant.description,
    phone: restaurant.phone,
    hours: restaurant.hours,
    distance: formatDistance(distanceKm),
    distanceKm: Number(distanceKm.toFixed(2)),
    coordinates: { lat, lng },
  };
};
