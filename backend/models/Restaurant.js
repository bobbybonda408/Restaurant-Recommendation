import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 5,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    zipCode: {
      type: String,
      trim: true,
      index: true,
    },
    area: {
      type: String,
      trim: true,
      index: true,
    },
    image: {
      type: String,
      required: true,
    },
    cuisine: {
      type: String,
      required: true,
      trim: true,
    },
    priceRange: {
      type: Number,
      enum: [2000, 2500, 3000, 3500],
      default: 2500,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    description: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    hours: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

restaurantSchema.index({ location: '2dsphere' });
restaurantSchema.index({ name: 'text', city: 'text', area: 'text', cuisine: 'text' });

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

export default Restaurant;
