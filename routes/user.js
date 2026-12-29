const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl, isLoggedIn } = require("../middleware.js");
const userController = require("../controllers/users.js");
const User = require("../models/user.js");
const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
const Message = require("../models/message.js");

// Signup Routes ("/signup")
router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));

// Login Routes ("/login")
router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(
        saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: "/login",
            failureFlash: true,
        }),
        userController.login,
    );

// Logout Route ("/logout")
router.get("/logout", userController.logout);

// =========================================================
// WISHLIST ROUTES
// =========================================================

// 1. View All Wishlisted Listings (GET /wishlists)
router.get(
    "/wishlists",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const user = await User.findById(req.user._id).populate({
            path: "wishlist",
            populate: { path: "reviews", select: "rating" },
        });

        res.render("users/wishlists.ejs", {
            wishlists: user.wishlist || [],
        });
    }),
);

// 2. Toggle Wishlist API (POST /wishlists/:listingId/toggle)
router.post(
    "/wishlists/:listingId/toggle",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const { listingId } = req.params;
        const user = await User.findById(req.user._id);

        const index = user.wishlist.indexOf(listingId);
        let saved = false;

        if (index === -1) {
            user.wishlist.push(listingId);
            saved = true;
        } else {
            user.wishlist.splice(index, 1);
            saved = false;
        }

        await user.save();
        res.json({ saved, count: user.wishlist.length });
    }),
);

// =========================================================
// TRIPS & BOOKING ROUTES
// =========================================================

// 1. View All Booked Trips (GET /trips)
router.get(
    "/trips",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const trips = await Booking.find({ guest: req.user._id })
            .populate("listing")
            .sort({ createdAt: -1 });

        res.render("users/trips.ejs", { trips });
    }),
);

// 2. Create a New Booking (POST /listings/:id/book)
router.post(
    "/listings/:id/book",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const { id } = req.params;
        const { checkIn, checkOut, guestsCount } = req.body;

        const listing = await Listing.findById(id);
        if (!listing) {
            req.flash("error", "Listing not found.");
            return res.redirect("/listings");
        }

        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);
        const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));

        if (!nights || nights <= 0) {
            req.flash("error", "Check-out date must be after check-in date.");
            return res.redirect(`/listings/${id}`);
        }

        // Total with 18% GST
        const subtotal = nights * listing.price;
        const totalPrice = Math.round(subtotal * 1.18);

        const newBooking = new Booking({
            listing: listing._id,
            guest: req.user._id,
            checkIn: startDate,
            checkOut: endDate,
            guestsCount: Number(guestsCount) || 1,
            totalPrice,
        });

        await newBooking.save();
        req.flash(
            "success",
            `Booking confirmed for ${nights} ${nights === 1 ? "night" : "nights"}!`,
        );
        res.redirect("/trips");
    }),
);

// 3. Cancel a Trip (DELETE /trips/:bookingId)
router.delete(
    "/trips/:bookingId",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const { bookingId } = req.params;
        await Booking.findOneAndDelete({
            _id: bookingId,
            guest: req.user._id,
        });

        req.flash("success", "Your trip has been cancelled.");
        res.redirect("/trips");
    }),
);

// =========================================================
// ACCOUNT / PROFILE ROUTE (GET /profile)
// =========================================================
router.get(
    "/profile",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const user = await User.findById(req.user._id);
        const myListings = await Listing.find({ owner: req.user._id });
        const myTripsCount = await Booking.countDocuments({ guest: req.user._id });

        res.render("users/profile.ejs", {
            profileUser: user,
            myListings,
            stats: {
                wishlists: user.wishlist ? user.wishlist.length : 0,
                trips: myTripsCount,
                listings: myListings.length,
            },
        });
    }),
);

// =========================================================
// 1. EDIT PROFILE (Username, Email, Avatar, Optional Password)
// =========================================================
router.post(
    "/profile/edit",
    isLoggedIn,
    upload.single("avatar"),
    wrapAsync(async (req, res) => {
        const { username, email, currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            req.flash("error", "User not found.");
            return res.redirect("/profile");
        }

        // Username & Email update
        if (username && username.trim()) user.username = username.trim();
        if (email && email.trim()) user.email = email.trim();

        // Avatar image upload (agar user ne nayi photo select ki ho)
        if (req.file) {
            user.avatar = {
                url: req.file.path,
                filename: req.file.filename,
            };
        }

        // Optional Password Change (agar user ne newPassword bhara ho)
        if (newPassword && newPassword.trim().length > 0) {
            if (!currentPassword) {
                req.flash("error", "Please enter your current password to set a new one.");
                return res.redirect("/profile");
            }
            try {
                await user.changePassword(currentPassword, newPassword.trim());
            } catch (err) {
                req.flash("error", "Current password is incorrect. Password was not changed.");
                return res.redirect("/profile");
            }
        }

        await user.save();

        // Username update hone ke baad Passport session refresh karo
        req.login(user, (err) => {
            if (err) {
                req.flash("error", "Profile updated, please log in again.");
                return res.redirect("/login");
            }
            req.flash("success", "Your profile has been updated successfully!");
            return res.redirect("/profile");
        });
    }),
);

// =========================================================
// 2. DELETE ACCOUNT (Password Verification Required)
// =========================================================
router.delete(
    "/profile",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const { password } = req.body;
        const user = await User.findById(req.user._id);

        if (!user || !password) {
            req.flash("error", "Please enter your password to delete your account.");
            return res.redirect("/profile");
        }

        // Passport-Local-Mongoose se password verify karo
        const { user: verifiedUser } = await user.authenticate(password);

        if (!verifiedUser) {
            req.flash("error", "Incorrect password! Account was not deleted.");
            return res.redirect("/profile");
        }

        // User ke trips & account delete karo
        await Booking.deleteMany({ guest: user._id });
        await User.findByIdAndDelete(user._id);

        req.logout((err) => {
            if (err) {
                return res.redirect("/listings");
            }
            req.flash("success", "Your account has been permanently deleted.");
            res.redirect("/listings");
        });
    }),
);

// =========================================================
// MESSAGES / INBOX ROUTES
// =========================================================

// 1. Inbox & Active Conversation (GET /messages & /messages?with=USER_ID)
router.get(
    "/messages",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const myId = req.user._id.toString();
        const activeUserId = req.query.with || null;
        const activeListingId = req.query.listing || null;

        // Mere saare sent + received messages fetch karo
        const allMsgs = await Message.find({
            $or: [{ sender: myId }, { receiver: myId }],
        })
            .populate("sender", "username avatar")
            .populate("receiver", "username avatar")
            .populate("listing", "title")
            .sort({ createdAt: 1 });

        // Unique conversations map banao (latest message ke saath)
        const convMap = new Map();
        for (const msg of allMsgs) {
            const other =
                msg.sender._id.toString() === myId ? msg.receiver : msg.sender;
            const otherId = other._id.toString();
            convMap.set(otherId, {
                user: other,
                lastMessage: msg.body,
                lastTime: msg.createdAt,
            });
        }

        const conversations = Array.from(convMap.values()).sort(
            (a, b) => new Date(b.lastTime) - new Date(a.lastTime),
        );

        let activeUser = null;
        let chatMessages = [];

        if (activeUserId) {
            activeUser = await User.findById(activeUserId, "username avatar email");
            if (activeUser) {
                chatMessages = allMsgs.filter(
                    (m) =>
                        (m.sender._id.toString() === myId &&
                            m.receiver._id.toString() === activeUserId) ||
                        (m.sender._id.toString() === activeUserId &&
                            m.receiver._id.toString() === myId),
                );
            }
        } else if (conversations.length > 0) {
            activeUser = conversations[0].user;
            const firstId = activeUser._id.toString();
            chatMessages = allMsgs.filter(
                (m) =>
                    (m.sender._id.toString() === myId &&
                        m.receiver._id.toString() === firstId) ||
                    (m.sender._id.toString() === firstId &&
                        m.receiver._id.toString() === myId),
            );
        }

        res.render("users/messages.ejs", {
            conversations,
            activeUser,
            chatMessages,
            activeListingId,
        });
    }),
);

// 2. Send a Message (POST /messages/:receiverId)
router.post(
    "/messages/:receiverId",
    isLoggedIn,
    wrapAsync(async (req, res) => {
        const { receiverId } = req.params;
        const { body, listingId } = req.body;

        if (!body || !body.trim()) {
            req.flash("error", "Message cannot be empty.");
            return res.redirect(`/messages?with=${receiverId}`);
        }

        if (receiverId === req.user._id.toString()) {
            req.flash("error", "You cannot send a message to yourself.");
            return res.redirect("/messages");
        }

        const msg = new Message({
            sender: req.user._id,
            receiver: receiverId,
            listing: listingId || null,
            body: body.trim(),
        });

        await msg.save();
        res.redirect(`/messages?with=${receiverId}`);
    }),
);

module.exports = router;