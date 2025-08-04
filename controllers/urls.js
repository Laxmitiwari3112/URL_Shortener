const URL = require("../models/urls");
const shortid = require("shortid");

async function handleGenerateNewShortURL(req, res) {
  const body = req.body;
  if (!body.url) {
    return res.status(401).json({ error: " URL is required" });
  }

  // shorten url length
  const shortId = shortid();

  await URL.create({
    shortId: shortId,
    redirectURL: body.url,
    visitHistory: [],
    createdBy: req.user._id, // user if from middleware : import if from that user
  });

  // return new shotened URL
  // return res.json({ id: shortId })//we swnd json res
  return res.render("home", {
    id: shortId,
  }); //render homepage with id : show this paramter on UI
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  return res.json({
    totalclicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
};
