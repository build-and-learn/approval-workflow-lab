import {
  Controller,
  Get,
  Route,
  Tags,
  Security,
  Request
} from "tsoa";

import type { Request as ExpressRequest } from "express";

import { UserService } from "./user.service.js";
import type { UserDTO } from "./user.dto.js";

@Route("users")
@Tags("Users")
export class UserController extends Controller {

  private readonly userService = new UserService();

  @Get("me")
  @Security("bearerAuth")
  public async getCurrentUser(
    @Request() request: ExpressRequest
  ): Promise<UserDTO> {

    const auth0User = (request as ExpressRequest & {
      user: { sub: string };
    }).user;

    const user = await this.userService.findOrCreate(
      auth0User.sub
    );

    return {
      id: user.id,
      auth0Id: user.auth0Id,
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}