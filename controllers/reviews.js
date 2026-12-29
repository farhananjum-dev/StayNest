const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

// Create Review: Naya review banakar listing ke reviews array me save karta hai
module.exports.createReview = async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "Thanks for sharing your review!");
    res.redirect(`/listings/${listing._id}`);
};

// Delete Review: Listing se review ID pull karke review document delete karta hai
module.exports.destroyReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Your review has been removed.");
    res.redirect(`/listings/${id}`);
};