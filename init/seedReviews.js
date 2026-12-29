require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

const MONGO_URL = process.env.ATLASDB_URL;
const AUTHOR_ID = "6b33a18be4b664bf495f1cd2"; // Tumhara iamfrn07 user ID

main()
    .then(() => {
        console.log("Connected to MongoDB Atlas");
        return seedReviews();
    })
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect(MONGO_URL);
}

const sampleComments = [
    "Amazing place! Very clean, peaceful, and exactly as shown in the photos.",
    "Great hospitality and prime location. Definitely booking again!",
    "Super comfortable stay with a lovely vibe. Highly recommended.",
    "Loved the ambience and interiors. Everything was smooth and well-managed.",
    "Value for money and a very welcoming host. Would love to visit again!",
];

const seedReviews = async () => {
    await Review.deleteMany({}); // Purane saare orphan reviews clear kar dega

    const listings = await Listing.find({});
    let count = 0;

    for (let listing of listings) {
        const randomComment = sampleComments[Math.floor(Math.random() * sampleComments.length)];
        const randomRating = Math.random() > 0.35 ? 5 : 4; // Mostly 5 ya 4 stars

        const newReview = new Review({
            comment: randomComment,
            rating: randomRating,
            author: AUTHOR_ID,
        });

        await newReview.save();
        listing.reviews.push(newReview._id);
        await listing.save();
        count++;
    }

    console.log(`Done! Added reviews to all ${count} listings.`);
    process.exit();
};