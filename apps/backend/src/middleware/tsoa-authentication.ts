import type { Request, Response } from "express";
import { requireAuth } from "./auth.middleware.js";

interface AuthenticatedUser {
  sub: string;
}

export function expressAuthentication(
  request: Request,
  securityName: string,
  scopes?: string[]
): Promise<AuthenticatedUser> {
  if (securityName !== "bearerAuth") {
    return Promise.reject(
      new Error("Unsupported authentication scheme")
    );
  }

  return new Promise((resolve, reject) => {
    requireAuth(
      request,
      {} as Response,
      (error?: unknown) => {
        if (error) {
          reject(error);
          return;
        }

        const sub = request.auth?.payload.sub;

        if (typeof sub !== "string") {
          reject(
            Object.assign(new Error("Unauthorized"), {
              status: 401
            })
          );
          return;
        }

        const tokenScopes = String(
          request.auth?.payload.scope ?? ""
        ).split(" ");

        if (
          scopes?.some(
            scope => !tokenScopes.includes(scope)
          )
        ) {
          reject(
            Object.assign(new Error("Insufficient scope"), {
              status: 403
            })
          );
          return;
        }

        resolve({ sub });
      }
    );
  });
}