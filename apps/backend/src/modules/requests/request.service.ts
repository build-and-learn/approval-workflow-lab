import { randomUUID } from "node:crypto";

import {
  ApprovalRequest,
  RequestStatus
} from "../../database/entities/approval-request.entity.js";

import { RequestRepository } from "./request.repository.js";

export class RequestService {

  constructor(
    private readonly repository = new RequestRepository()
  ) {}

  async create(
    requesterId: string,
    title: string,
    description: string
  ): Promise<ApprovalRequest> {

    const request = new ApprovalRequest();

    request.id = randomUUID();
    request.title = title;
    request.description = description;
    request.requesterId = requesterId;
    request.status = RequestStatus.DRAFT;

    return this.repository.create(request);
  }

  async getMyRequests(
    requesterId: string
  ): Promise<ApprovalRequest[]> {
    return this.repository.findByRequester(requesterId);
  }

  async getMyRequest(
    id: string,
    requesterId: string
  ): Promise<ApprovalRequest> {

    const request = await this.repository.findById(id);

    if (!request || request.requesterId !== requesterId) {
      throw Object.assign(
        new Error("Request not found"),
        { status: 404 }
      );
    }

    return request;
  }

  async submit(
    id: string,
    requesterId: string
  ): Promise<ApprovalRequest> {

    const request = await this.getMyRequest(
      id,
      requesterId
    );

    if (request.status !== RequestStatus.DRAFT) {
      throw Object.assign(
        new Error("Only draft requests can be submitted"),
        { status: 409 }
      );
    }

    request.status = RequestStatus.PENDING;

    return this.repository.save(request);
  }
}