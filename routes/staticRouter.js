// homepage routes
const express = require("express");
const URL = require("../models/urls");
const { restrictTo } = require("../middlewares/auth");
const { route } = require("./url");

const router = express.Router();

// Admin
router.get("/admin/urls", restrictTo(["ADMIN"]), async (req, res) => {
  // return all users
  const allUrls = await URL.find({});

  return res.render("home", {
    urls: allUrls,
  });
});

// Normal - user
router.get("/", restrictTo(["NORMAL", "ADMIN"]), async (req, res) => {
  // return only current user : so user get urls created by current user only
  // if (!req.user) return res.redirect("/login");
  const allUrls = await URL.find({ createdBy: req.user._id });

  // // return all users
  // const allUrls = await URL.find({});

  return res.render("home", {
    urls: allUrls,
  });
});

// route : sign up page
router.get("/signup", (req, res) => {
  return res.render("signup");
});

// route : login page
router.get("/login", (req, res) => {
  return res.render("login");
});

module.exports = router;
