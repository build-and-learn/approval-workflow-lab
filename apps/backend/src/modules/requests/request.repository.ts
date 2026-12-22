import { AppDataSource } from "../../database/data-source.js";

import {
  ApprovalRequest
} from "../../database/entities/approval-request.entity.js";

export class RequestRepository {

  private get repository() {
    return AppDataSource.getRepository(ApprovalRequest);
  }

  async create(
    request: ApprovalRequest
  ): Promise<ApprovalRequest> {
    return this.repository.save(request);
  }

  async findByRequester(
    requesterId: string
  ): Promise<ApprovalRequest[]> {
    return this.repository.find({
      where: { requesterId },
      order: { createdAt: "DESC" }
    });
  }

  async findById(
    id: string
  ): Promise<ApprovalRequest | null> {
    return this.repository.findOne({
      where: { id }
    });
  }

  async save(
    request: ApprovalRequest
  ): Promise<ApprovalRequest> {
    return this.repository.save(request);
  }
}