// Create URL Shortener : SERVER SIDE RENDERING : AUTHENTICATION :  COOOKIES [cookies, response]

// takes valid URL - return shortened version URL

// keep track total visits/ click on url

// ROUTES -
// POST/URL : generates new url
// GET/:id : redirect to user to original URL
// GET/URL/analystics/:id : return clicks for the provided short id : return no. of clicks on that url

// use short id service : npmjs.com
// search : short id
// use nano id : install nano id
// npm i nanoid
// const {nanoid} = requre('nanoid')
// nanoid(length) : nanoid(8) // "TDUD7DF9"

// ------------------------------------------------------------------------------


// Server Side Rendering

// to solve this problem : server side templating
// EJS : Embedded js templating
// PUG :
// Handlebars : 


// install templating : ejs express
// npm i ejs

// give template to ejs


// -----------------------------------------------------------------------------------


// Authenication Patterns : [login] : lost uid on refresh

// statefull : which maintains state or data or server side
// stateless : which has no state

// states : data : maps or maintain something


// STATEFULL-------------------------------------------------------
// CLIENT -- give --> password / username --> SERVER 
// SERVER -- return--> session unique-id[u-id] --> CLIENT

// cllient : use this u-id to req anything to server
// server : checks who is user with u-id , if servers identify the u-id then it respond to client

// how to transfer Unique ID 
// CLIENT ------ cookies  --------> SERVER : [usually use in server side rendering : direct server interaction]
// CLIENT ------ response --------> SERVER : [usually use in rest API]
// CLIENT ------ headers  --------> SERVER


// EXPRESS FLOW -----------------------------------------------------
// client --> middleware --> endpoint route

// middleware : checks for cookies value or u-id[tokens], 
//              if valid calls next() else reject the request

// CREATE COOKIE:----
// to store unique id for logged in user instal npm package
// goto : npm uuid
// npm i uuid
// import this uuid as : { v4: name-uuid}
// const {v4: uuid } = require("uuid")

// install cookie parser : npm i cookie-parser
//  to parse cookie details
// 


// ---------------------------------------------------------------------

// STATELESS : do not log out on refresh

// client req to server with username or password :
// server do not keep any generated uid : it will give unique stamps[like uid] to users username and password
// which server used to checks that user that is it loggedin or not by verifying that stamps exist or not

// JWT authentication :
// go to : JWT tokens : generate unique-id[tokens] which give to user by giving payload [data like user name or password]

// we take these tokens and place in user's cookies : so we gat same  "payload[data]" that generat this token

// need library : npm i jsonwebtoken 
// this used store actual tokens


// -----------------------------------------------------------------------------------------------------------

// COOKIES 

// client req to server with [username , password] 
// server checks user in Database 
// if user present , server generate tokens[JWT] : (id, name, email)toekns : tokens - djhjhm
// needs to send to client securely , can send with two ways : 1. cookies 2. response 

// COOKIES : res.cookies("data[name like uid or token]", secret-key)

// cookies are domain specific : domain attached
//   res.cookie("uid", token);
// pass domain : which can access these cookies and expiry dates like one day
//   res.cookie("uid", token, {
//     domain: "www.google.com"
//   });

// cookies are limited to browsers: can not access to mobile application

// ----------------------------------
// RESPONSE : res.json({token})

// server generate tokens send these tokens to user
// server needs to preserve these tokens
// server can keep these in user device, or in file

// user want to access route
// so server keep in each http method
// create : header: { Tokens:  token}

// standard way 
// has built in header authorixation
// header : {
//             authorization: Bearer <token>     }
// bearer authnetication (token authentication)

// COOKIE : only for browser
// header:send token in json, user needs to keep securely
// when any one req we use header : { authorization : Bearer <tokens>}

// can read more in bearer authentication


// ---------------------------------------------------------------------------------

// AUTHORIZATION 

// authentiation : checks user belongs or not : login
// authorization : checks are you authorise to access that service

// add role in each collection : like normal or admin

// normal : login -  http://localhost:8000
// db.coll.updateMany({}, { $set:  {role: "NORMAL"}})
// db.users.updateMany({}, { $set:  {role: "NORMAL"}})


// set - admin : login - http://localhost:8000/admin/urls
// db.users.updateMany({ email: "piyushh@gmail.com"}, { $set:  {role: "ADMIN"}})