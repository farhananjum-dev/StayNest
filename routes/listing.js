const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");

// Multer Config: Max 2 MB per image + sirf image files allowed
const upload = multer({
    storage,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2 MB limit (per file)
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files (JPG, PNG, WEBP) are allowed!"), false);
        }
    },
});

// Index & Create Routes ("/listings")
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.array("listing[images]", 5), // Max 5 images ek saath Cloudinary par upload hongi (req.files me)
        validateListing,
        wrapAsync(listingController.createListing),
    );

// New Route ("/listings/new") — hamesha "/:id" se pehle rakho
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Show, Update & Delete Routes ("/listings/:id")
router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.array("listing[images]", 5), // Edit karte time max 5 nayi images upload hongi
        validateListing,
        wrapAsync(listingController.updateListing),
    )
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// Edit Route ("/listings/:id/edit")
router.get(
    "/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm),
);

module.exports = router;