import { Location } from "../modules/user.js";

 export async function storeUserInfo(userId="jukantisuprith@gmail.com", longitude, latitude) {
  try {
    console.log("Storing user info:", userId, longitude, latitude);
    if (!userId || !latitude || !longitude) {
      console.error("Missing required fields");
      return { success: false, message: "Missing required fields" };
    }

    // Check if user already has a location record
    let existingUser = await Location.findOne({ userId });

    if (existingUser) {
      existingUser.coordinates = {
        type: "Point",
        coordinates: [longitude, latitude], // GeoJSON format: [lon, lat]
      };
      await existingUser.save();
      console.log("✅ Updated existing user location");
    } else {
      const newUser = new Location({
        userId,
        coordinates: {
          type: "Point",
          coordinates: [longitude, latitude],
        },
      });
      await newUser.save();
      console.log("✅ Saved new user location");
    }

    return { success: true };
  } catch (err) {
    console.error("❌ Error storing user info:", err.message);
    return { success: false, message: err.message };
  }
}


export async function getNearByUsers(lon,lat) {
  try {

    if (!lat || !lon) {
      return ({ message: "Latitude and longitude are required" });
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);

    if (isNaN(latitude) || isNaN(longitude)) {
      return { message: "Invalid coordinates" };
    }

    // Use $nearSphere (more accurate for Earth)
    const nearbyUsers = await Location.find({
  coordinates: {
    $nearSphere: {
      $geometry: { type: "Point", coordinates: [longitude, latitude] },
      $maxDistance: 1000, // 1 km
    },
  },
}).select("userId coordinates");

    return {
      success: true,
      count: nearbyUsers.length,
      users: nearbyUsers,
    };
    
  } catch (err) {
    console.error("Error finding nearby users:", err);
    return res.status(500).json({ message: "Error finding nearby users" });
  }
}