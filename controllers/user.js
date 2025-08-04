// Sign-in controller
const { v4: uuidv4 } = require("uuid");
const User = require("../models/user"); //import sign-in schema
const { setUser, getUser } = require("../service/auth");
// signup
async function handleUserSignUp(req, res) {
  const { name, email, password } = req.body;
  await User.create({
    name,
    email,
    password,
  });

  // return res.render('home');
  return res.redirect("/");
}

// login
async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (!user) {
    return res.render("login", {
      error: "Invalid Username or Password!",
    });
  }

  // // Stateful :
  // // if everything is correct : create session id
  // // statefull :  create session id for authentication
  // const sessionId = uuidv4(); //stores these session id using function[service/auth.js]
  // setUser(sessionId, user);

  // // set cookie in response
  // res.cookie("uid", sessionId);

  const token = setUser(user); // stateless

  // // res.cookie("uid", token);//
  // // // // can change domain
  // // // res.cookie('uid', token,{
  // // //   domain: 'www.google.com'
  // // //  })

  // // return res.redirect("/");
  // // // return res.render('home');

  // return res.json({ token });

  res.cookie("token", token); // Authorization
  return res.redirect("/");
}

module.exports = {
  handleUserSignUp,
  handleUserLogin,
};
