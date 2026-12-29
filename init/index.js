require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

const MONGO_URL = process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("connected to MongoDB Atlas");
        return initDB();
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});

    const updatedData = [];

    for (let obj of initData.data) {
        let geometry = obj.geometry;

        // Agar listing me pehle se geometry nahi hai, toh Mapbox se real coordinates fetch karega
        if (!geometry || !geometry.coordinates || geometry.coordinates.length === 0) {
            const response = await geocodingClient
                .forwardGeocode({
                    query: `${obj.location}, ${obj.country}`,
                    limit: 1,
                })
                .send();

            if (response.body.features.length > 0) {
                geometry = response.body.features[0].geometry;
            }
        }

        updatedData.push({
            ...obj,
            owner: "6b33a18be4b664bf495f1cd2", // <-- Naya iamfrn07 user ID
            geometry: geometry,
        });
    }

    await Listing.insertMany(updatedData);

    console.log("Data was initialized to MongoDB Atlas with real Mapbox locations!");
    process.exit();
};