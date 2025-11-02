// models/Location.js
import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  coordinates: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  },
});


// Add geospatial index for proximity queries
locationSchema.index({ coordinates: "2dsphere" });

export const Location = mongoose.model("Location", locationSchema);