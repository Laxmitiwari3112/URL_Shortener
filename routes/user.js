// routes on Sign-in page

const express = require("express");
const { handleUserSignUp, handleUserLogin } = require("../controllers/user");
const router = express.Router();

// SIGN-UP
router.post("/", handleUserSignUp);

// LOGIN
router.post("/login", handleUserLogin);

module.exports = router;
