if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const mongoose = require("mongoose");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/staynest"; // Apna exact DB URL check kar lena
const mapToken = process.env.MAP_TOKEN;

if (!mapToken) {
    console.log("ERROR: .env me MAP_TOKEN nahi mila!");
    process.exit(1);
}

const geocodingClient = mbxGeocoding({ accessToken: mapToken });

async function geocodeAllListings() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Connected to DB");

        // Saare existing listings fetch karo
        const listings = await Listing.find({});
        console.log(`Total listings found: ${listings.length}`);

        let updatedCount = 0;

        for (let listing of listings) {
            const query = listing.country
                ? `${listing.location}, ${listing.country}`
                : listing.location;

            try {
                const response = await geocodingClient
                    .forwardGeocode({
                        query: query,
                        limit: 1,
                    })
                    .send();

                if (response.body.features && response.body.features.length > 0) {
                    listing.geometry = response.body.features[0].geometry;
                    await listing.save();
                    updatedCount++;
                    console.log(`✅ Updated: ${listing.title} (${query}) ->`, listing.geometry.coordinates);
                } else {
                    console.log(`⚠️ Coordinates nahi mile: ${listing.title} (${query})`);
                }
            } catch (err) {
                console.log(`❌ Failed for ${listing.title}:`, err.message);
            }
        }

        console.log(`\nDone! ${updatedCount}/${listings.length} listings geocoded successfully.`);
    } catch (err) {
        console.log("DB Connection Error:", err);
    } finally {
        await mongoose.connection.close();
    }
}

geocodeAllListings();