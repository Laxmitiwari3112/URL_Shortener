// Create Schema

const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      requied: true,
      unqiue: true,
    },
    redirectURL: {
      type: String,
      requied: true,
    },
    // arr of obj : total clicks
    visitHistory: [{ timestamp: { type: Number } }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users", //refers schema : created by loggin user
    },
  },
  { timestamps: true }
);

const URL = mongoose.model("url", urlSchema);

module.exports = URL;
