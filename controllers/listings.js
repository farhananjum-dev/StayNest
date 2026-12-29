const Listing = require("../models/listing.js");
const { cloudinary } = require("../cloudConfig.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

// Helper: Lambe title ko 22 characters ke baad "..." lagakar toast ke liye short rakhta hai
const shortTitle = (title) =>
    title && title.length > 22 ? title.slice(0, 22) + "..." : title;

// Index: Search (?q=...) aur Category (?category=homes|hotels) filter ke saath listings fetch karta hai
module.exports.index = async (req, res) => {
    const { q, category } = req.query;
    let filter = {};

    // 1. Search Bar Query (?q=patna) — title, location aur country me case-insensitive search
    if (q && q.trim() !== "") {
        const regex = new RegExp(q.trim(), "i");
        filter.$or = [
            { title: regex },
            { location: regex },
            { country: regex },
        ];
    }

    // 2. Category Tab Filter (?category=homes ya ?category=hotels)
    const hotelKeywords = /hotel|residency|regency|inn|resort|palace|suites|premier|taj|maurya|chanakya/i;

    if (category === "hotels") {
        filter.title = hotelKeywords;
    } else if (category === "homes") {
        filter.title = { $not: hotelKeywords };
    }

    const allListings = await Listing.find(filter).populate("reviews", "rating");

    res.render("listings/index.ejs", {
        allListings,
        currentCategory: category || "",
        currentPath: req.path,
        searchQuery: q ? q.trim() : "",
    });
};

// New Form: Nayi listing add karne ka form (new.ejs) render karta hai
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// Show: Ek single listing, uske owner, aur populated reviews (author ke saath) dikhata hai
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        })
        .populate("owner");

    if (!listing) {
        req.flash(
            "error",
            "We couldn't find that listing. It may have been removed.",
        );
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};

// Create: Geocoding coordinates, multiple Cloudinary images (req.files) aur form data save karta hai
module.exports.createListing = async (req, res) => {
    // Location + Country ko coordinates ([lng, lat]) me convert karo
    const queryLocation = req.body.listing.country
        ? `${req.body.listing.location}, ${req.body.listing.country}`
        : req.body.listing.location;

    const response = await geocodingClient
        .forwardGeocode({
            query: queryLocation,
            limit: 1,
        })
        .send();

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    // Mapbox se mile GeoJSON coordinates save karo
    if (response.body.features && response.body.features.length > 0) {
        newListing.geometry = response.body.features[0].geometry;
    } else {
        // Fallback: agar location na mile toh default coordinates save hon (taaki validation error na aaye)
        newListing.geometry = {
            type: "Point",
            coordinates: [85.1376, 25.5941],
        };
    }

    // Multer upload.array() se saari uploaded images req.files me aati hain
    if (req.files && req.files.length > 0) {
        newListing.images = req.files.map((file) => ({
            url: file.path,
            filename: file.filename,
        }));
    }

    await newListing.save();

    req.flash("success", `"${shortTitle(newListing.title)}" is now live.`);
    res.redirect("/listings");
};

// Edit Form: Existing listing ka data aur low-res thumbnail preview edit.ejs me bhejta hai
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash(
            "error",
            "We couldn't find that listing. It may have been removed.",
        );
        return res.redirect("/listings");
    }

    // Safe fallback: naye "images" array ya purane single "image" se preview URL nikalta hai
    let originalImageUrl = "";
    if (listing.images && listing.images.length > 0) {
        originalImageUrl = listing.images[0].url;
    } else if (listing.image && listing.image.url) {
        originalImageUrl = listing.image.url;
    }

    // Cloudinary se fast thumbnail preview (width: 250px)
    if (originalImageUrl && originalImageUrl.includes("/upload")) {
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    }

    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

// Update: Edited data save + selected purani images delete + nayi files add + auto-geocoding
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { returnDocument: "after" },
    );

    // 1. Agar user ne edit form me kuch purani photos delete karne ke liye tick ki hain
    if (req.body.deleteImages && req.body.deleteImages.length > 0) {
        const toDelete = Array.isArray(req.body.deleteImages)
            ? req.body.deleteImages
            : [req.body.deleteImages];

        for (let filename of toDelete) {
            // Sirf real Cloudinary files delete karo (Unsplash sample URLs ko skip karo)
            if (
                filename &&
                !filename.startsWith("listing_") &&
                filename !== "listingimage"
            ) {
                await cloudinary.uploader.destroy(filename);
            }
        }

        // MongoDB ke images array se un photos ko pull (remove) karo
        await listing.updateOne({
            $pull: { images: { filename: { $in: toDelete } } },
        });
    }

    // 2. Agar user ne edit karte time nayi images upload ki hain
    if (req.files && req.files.length > 0) {
        const newImages = req.files.map((file) => ({
            url: file.path,
            filename: file.filename,
        }));
        listing.images.push(...newImages); // Purani photos me nayi photos add hongi
    }

    // 3. Auto-geocoding: location ya country update hui hai toh naye coordinates nikalo
    if (
        req.body.listing &&
        (req.body.listing.location || req.body.listing.country)
    ) {
        const queryLocation = req.body.listing.country
            ? `${req.body.listing.location}, ${req.body.listing.country}`
            : req.body.listing.location;

        try {
            const geoResponse = await geocodingClient
                .forwardGeocode({
                    query: queryLocation,
                    limit: 1,
                })
                .send();

            if (
                geoResponse.body.features &&
                geoResponse.body.features.length > 0
            ) {
                listing.geometry = geoResponse.body.features[0].geometry;
            }
        } catch (err) {
            console.log("Geocoding update error:", err.message);
        }
    }

    // Changes (nayi images + updated geometry) save karo
    await listing.save();

    req.flash("success", "Changes saved. Your listing is up to date.");
    res.redirect(`/listings/${id}`);
};

// Delete: Listing ko (aur post-hook se uske reviews ko) delete karta hai
module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
        req.flash(
            "error",
            "We couldn't find that listing. It may have been removed.",
        );
        return res.redirect("/listings");
    }

    req.flash(
        "success",
        `"${shortTitle(deletedListing.title)}" has been removed.`,
    );
    res.redirect("/listings");
};