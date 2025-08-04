// store uuid - sessionId
const jwt = require("jsonwebtoken"); //maintain stateless : used to store web tokens
const secret = "Piyush$123@$";

// statefull : maintain state by map
// const sessionIdToUserMap = new Map();
// hash map fn : empty on refresh so need to fix this until logged out

function setUser(user) {
  return jwt.sign(
    {
      //user data : [payload]
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    secret
  );
  // use user as payload :token asignment
  // sessionIdToUserMap.set(id, user);//statefull
}

// function setUser(id, user){
//     // // create tokens for user : create short id
//     // const payload = {
//     //     id,
//     //     ...user,
//     // };
//     // return jwt.sign(payload, secret); // need to have secret-key to create  token
//     sessionIdToUserMap.set(id, user); // statefull
// };

function getUser(token) {
  if (!token) return null;
  return jwt.verify(token, secret); //stateless : verify the user with secret-key provided by us
  // return sessionIdToUserMap.get(id);//statefull :
}

module.exports = {
  setUser,
  getUser,
};
