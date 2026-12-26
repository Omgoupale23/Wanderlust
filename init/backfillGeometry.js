require("dotenv").config();
const mongoose = require("mongoose");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const Listing = require("../models/listing");

const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

async function backfill() {
  await mongoose.connect(process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust");

  const listings = await Listing.find({
    $or: [
      { geometry: { $exists: false } },
      { "geometry.coordinates": { $exists: false } },
      { "geometry.coordinates": { $size: 0 } },
    ],
  });

  for (const listing of listings) {
    const query = `${listing.location}, ${listing.country || ""}`.trim();
    const res = await geocodingClient
      .forwardGeocode({ query, limit: 1 })
      .send();

    if (res.body.features.length) {
      listing.geometry = res.body.features[0].geometry;
      await listing.save();
      console.log("Updated:", listing.title, listing.geometry.coordinates);
    } else {
      console.log("Skipped (no geocode match):", listing.title);
    }
  }

  await mongoose.disconnect();
}

backfill().catch(console.error);