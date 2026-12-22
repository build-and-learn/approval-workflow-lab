import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index
} from "typeorm";

import { User } from "./user.entity.js";

export enum RequestStatus {
  DRAFT = "DRAFT",
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED"
}

@Entity("approval_requests")
export class ApprovalRequest {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({
    type: "varchar",
    length: 200
  })
  title!: string;

  @Column({
    type: "text"
  })
  description!: string;

  @Column({
    type: "varchar",
    length: 30,
    default: RequestStatus.DRAFT
  })
  status!: RequestStatus;

  @Index()
  @Column("uuid")
  requesterId!: string;

  @ManyToOne(() => User, {
    nullable: false,
    onDelete: "RESTRICT"
  })
  @JoinColumn({ name: "requesterId" })
  requester!: User;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}