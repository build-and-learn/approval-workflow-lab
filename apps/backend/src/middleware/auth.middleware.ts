import { auth } from "express-oauth2-jwt-bearer";

const domain = process.env.AUTH0_DOMAIN;
const audience = process.env.AUTH0_AUDIENCE;

if (!domain || !audience) {
  throw new Error(
    "AUTH0_DOMAIN and AUTH0_AUDIENCE must be configured"
  );
}

export const requireAuth = auth({
  audience,
  issuerBaseURL: `https://${domain}/`,
  tokenSigningAlg: "RS256"
});