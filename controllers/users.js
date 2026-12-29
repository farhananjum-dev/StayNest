const User = require("../models/user.js");

// Signup Form: Signup page render karta hai
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// Signup Logic: Naya user register karta hai aur turant auto-login karwata hai
module.exports.signup = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);

        // Auto-login after signup
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", `Welcome to StayNest, ${username}! Your account is ready.`);
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", "An account with that username already exists. Try another one.");
        res.redirect("/signup");
    }
};

// Login Form: Airbnb-style Login page render karta hai
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

// Login Logic: Successful login ke baad redirect karta hai
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back! Great to see you again.");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// Logout Logic: User session end karke redirect karta hai
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "You've been logged out. See you again soon!");
        res.redirect("/listings");
    });
};