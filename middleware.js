const Listing = require("./models/listing");
const { listingSchema, reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/review");


// 1. Check karta hai ki user logged in hai ya nahi
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    // Agar request POST/DELETE review wali hai, toh redirectUrl ko listing page set karo
    if (req.originalUrl.includes("/reviews")) {
      req.session.redirectUrl = `/listings/${req.params.id}`;
    } else {
      req.session.redirectUrl = req.originalUrl;
    }

    req.flash("error", "Please log in to continue.");
    return res.redirect("/login");
  }
  next();
};

// 2. Passport session reset se pehle redirectUrl ko res.locals me save karta hai
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

// 3. Check karta hai ki logged-in user hi is listing ka owner hai ya nahi
module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);

  // Agar listing ka owner match nahi karta toh edit/delete block karke wapas bhej do
  if (!listing.owner || !listing.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to make changes to this listing.");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

// 4: Middleware: Listing form ke data ko server-side (Joi) se validate karta hai
module.exports.validateListing = (req, res, next) => {
    if (!req.body || !req.body.listing) {
        throw new ExpressError(400, "Send valid data for listing");
    }
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// 5: Middleware: Review data ko server-side (Joi) se validate karta hai
module.exports.validateReview = (req, res, next) => {
    if (!req.body || !req.body.review) {
        throw new ExpressError(400, "Send valid data for review");
    }
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Check karta hai ki logged-in user hi is review ka author hai ya nahi
module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);

  if (!review.author || !review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "You can only delete your own reviews.");
    return res.redirect(`/listings/${id}`);
  }
  next();
};