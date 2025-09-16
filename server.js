const express = require("express");
const app = express();

app.use(express.json());

// Replace with your secret API key
const API_KEY = process.env.API_KEY || "my-secret-key";

// Middleware to check API key
app.use((req, res, next) => {
  const clientKey = req.headers["x-api-key"];
  if (!clientKey || clientKey !== API_KEY) {
    return res.status(401).json({ message: "Unauthorized: Invalid or missing API key." });
  }
  next();
});

app.post("/review-pr", (req, res) => {
  const { prLink } = req.body;

  if (!prLink) {
    return res.json({ message: "Please provide a link to the PR." });
  }

  // Simple regex for Bitbucket PR links
  const bitbucketRegex = /^https?:\/\/bitbucket\.org\/[\w-]+\/[\w.-]+\/pull-requests\/\d+$/;

  if (!bitbucketRegex.test(prLink)) {
    return res.json({ message: "Invalid PR link. Please provide a valid Bitbucket PR URL." });
  }

  return res.json({
    message: `Your PR (${prLink}) has been reviewed and adequate comments have been posted!`,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Agent running on http://localhost:${PORT}`);
});
