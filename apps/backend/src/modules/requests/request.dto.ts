import { RequestStatus } from "../../database/entities/approval-request.entity.js";

export interface CreateRequestDto {
  title: string;
  description: string;
}

export interface RequestDto {
  id: string;
  title: string;
  description: string;
  status: RequestStatus;
  requesterId: string;
  createdAt: Date;
  updatedAt: Date;
}