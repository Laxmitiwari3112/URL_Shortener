const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");

const urlRoute = require("./routes/url");
const URL = require("./models/urls.js");
const staticRoute = require("./routes/staticRouter.js");
const userRoute = require("./routes/user.js");

const { connectToMongoDb } = require("./connection/connect");
const { restrictTo, checkForAuthentication } = require("./middlewares/auth.js");

const app = express();
const PORT = 8000;

// Connection
connectToMongoDb("mongodb://127.0.0.1:27017/shortened-url").then(
  console.log("MongoDB Connected!")
);

// set the view engine to ejs : ('setViewEngine', 'NameOfViewEngine')
app.set("view engine", "ejs");
// where these views are store : ("views", PathName)
app.set("views", path.resolve("./views"));

// // homepage: dont need to do server side rendering
// // Server Side Rendering
// // app.get("/test", (req, res) => { return res.end("<h1>Hey from Server</h1>")} );
// app.get("/test", async (req, res) => {
//     const allUrls = await URL.find({});

//     // render("view-name")
//     return res.render("home",{
//         // PassVariables
//         urls: allUrls,
//     });

//     // // Make HTML page
//     // return res.end(
//     //     `<html>
//     //         <head>
//     //          <body>
//     //            <ol>
//     //             ${allUrls.map(url => `<li>${url.shortId} - ${url.redirectURL} - ${url.visitHistory.length}</li>`).join("")}
//     //            </ol>
//     //          </body>
//     //         </head>
//     //     </html>`
//     // )
// })

app.use(express.json()); // middleware: Parse incoming bodies
app.use(express.urlencoded({ extended: false })); // Parse incoming form data
app.use(cookieParser()); //now we can use cookies : parse cookies
app.use(checkForAuthentication);

// POST req: to short url
// only logged in user can access app [/url] : so use restrict to login middleware
// app.use("/url", restrictToLoggedInUserOnly, urlRoute);
app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoute); // normal user

// SignUp-Page route
app.use("/user", userRoute);

// homepage route : checks user authicated or not
// app.use("/", checkAuth, staticRoute);
app.use("/", staticRoute);

// GET req : visit site with short url
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    // find with shortId : {find},{update}
    { shortId },
    {
      // push in arr
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
  );

  res.redirect(entry.redirectURL);
});

app.listen(PORT, () => console.log(`Server Started at PORT ${PORT}`));
