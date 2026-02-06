const { auth } = require("express-oauth2-jwt-bearer");

const auth0Middleware = auth({
  audience: "https://mern-backend-api",
  issuerBaseURL: "https://mern-demo-auth.us.auth0.com/",
  tokenSigningAlg: "RS256",
});

module.exports = auth0Middleware;
