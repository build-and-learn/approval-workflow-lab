import {
  Controller,
  Get,
  Route,
  Tags,
  Security,
  Request
} from "tsoa";

import type { Request as ExpressRequest } from "express";

interface CurrentUserResponse {
  auth0Id: string;
  authenticated: boolean;
}

@Route("auth")
@Tags("Authentication")
export class AuthController extends Controller {

  @Get("me")
  @Security("bearerAuth")
  public async getCurrentUser(
    @Request() request: ExpressRequest
  ): Promise<CurrentUserResponse> {

    const user = (request as ExpressRequest & {
      user: { sub: string };
    }).user;

    return {
      auth0Id: user.sub,
      authenticated: true
    };
  }
}