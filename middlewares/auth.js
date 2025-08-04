// this middleware handle authication ----> Authorization

const { get } = require("mongoose");
const { getUser } = require("../service/auth");

// AUTHENTIICATION
function checkForAuthentication(req, res, next) {
  //   const authentiationHeaderValue = req.headers["authorization"];
  const tokenCookie = req.cookies?.token;
  req.user = null; // req.user does not exist

  if (!tokenCookie) return next();

  //   if (
  //     !authentiationHeaderValue ||
  //     !authentiationHeaderValue.startsWith("Bearer")
  //   ) {
  //     return next();
  //   }

  // validation : validate authorization header value
  //   const token = authentiationHeaderValue.split("Bearer ")[1];

  const token = tokenCookie;
  const user = getUser(token);

  req.user = user;

  return next();
}

//  AUTHORIZATION
// Admin, normal
function restrictTo(roles = []) {
  return function (req, res, next) {
    if (!req.user) return res.redirect("/login");

    if (!roles.includes(req.user.role)) return res.end("UnAuthorized");

    return next();
  };
}

// // force to be logged in
// async function restrictToLoggedInUserOnly(req, res, next) {
//   // // console.log(req);
//   // const userUid = req.cookies?.uid;

//   const userUid = req.headers["authorization"];

//   if (!userUid) return res.redirect("/login"); // only logged in are allow

//   const token = userUid.split("Bearer ")[1]; // "Bearer [23u1232ukhdjdh]"
//   // get logged-in user : uuid as reference of logged-in user
//   // const user = getUser(userUid);
//   const user = getUser(token);
//   if (!user) return res.redirect("/login");

//   // if everthing is okay : user has uuid and also logged-in
//   req.user = user; //return logged-in user

//   next();
// }

// // checks only
// async function checkAuth(req, res, next) {
//   // // console.log(req)
//   // const userUid = req.cookies?.uid;

//   const userUid = req.headers["authorization"];
//   const token = userUid.split("Bearer ")[1];

//   const user = getUser(token);
//   //   const user = getUser(userUid);

//   req.user = user; //return logged-in user
//   next();
// }

module.exports = {
  //   restrictToLoggedInUserOnly,
  //   checkAuth,
  checkForAuthentication,
  restrictTo,
};
