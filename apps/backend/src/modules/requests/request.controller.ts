import {
  Controller,
  Get,
  Post,
  Route,
  Tags,
  Security,
  Request,
  Body,
  Path,
  SuccessResponse
} from "tsoa";

import type {
  Request as ExpressRequest
} from "express";

import { RequestService } from "./request.service.js";

import type {
  CreateRequestDto,
  RequestDto
} from "./request.dto.js";

@Route("requests")
@Tags("Requests")
@Security("bearerAuth")
export class RequestController extends Controller {

  private readonly service = new RequestService();

  private getAuth0Id(
    request: ExpressRequest
  ): string {
    const user = (request as ExpressRequest & {
      user: {
        sub: string;
      };
    }).user;

    return user.sub;
  }

  @Post()
  @SuccessResponse("201", "Created")
  public async createRequest(
    @Request() request: ExpressRequest,
    @Body() body: CreateRequestDto
  ): Promise<RequestDto> {

    const auth0Id = this.getAuth0Id(request);

    // Resolve the authenticated application user
    // using the UserService created in Step 5.
    const { UserService } = await import(
      "../users/user.service.js"
    );

    const user = await new UserService().findOrCreate(
      auth0Id
    );

    const result = await this.service.create(
      user.id,
      body.title,
      body.description
    );

    this.setStatus(201);

    return result;
  }

  @Get()
  public async getMyRequests(
    @Request() request: ExpressRequest
  ): Promise<RequestDto[]> {

    const auth0Id = this.getAuth0Id(request);

    const { UserService } = await import(
      "../users/user.service.js"
    );

    const user = await new UserService().findOrCreate(
      auth0Id
    );

    return this.service.getMyRequests(user.id);
  }

  @Get("{id}")
  public async getRequest(
    @Request() request: ExpressRequest,
    @Path() id: string
  ): Promise<RequestDto> {

    const auth0Id = this.getAuth0Id(request);

    const { UserService } = await import(
      "../users/user.service.js"
    );

    const user = await new UserService().findOrCreate(
      auth0Id
    );

    return this.service.getMyRequest(id, user.id);
  }

  @Post("{id}/submit")
  public async submitRequest(
    @Request() request: ExpressRequest,
    @Path() id: string
  ): Promise<RequestDto> {

    const auth0Id = this.getAuth0Id(request);

    const { UserService } = await import(
      "../users/user.service.js"
    );

    const user = await new UserService().findOrCreate(
      auth0Id
    );

    return this.service.submit(id, user.id);
  }
}