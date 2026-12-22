import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index
} from "typeorm";

export enum UserRole {
  REQUESTER = "REQUESTER",
  APPROVER = "APPROVER",
  ADMIN = "ADMIN"
}

@Entity("users")
export class User {

  @PrimaryColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({
    type: "varchar",
    length: 255
  })
  auth0Id!: string;

  @Column({
    type: "varchar",
    length: 255,
    nullable: true
  })
  email!: string | null;

  @Column({
    type: "varchar",
    length: 255,
    nullable: true
  })
  displayName!: string | null;

  @Column({
    type: "varchar",
    length: 30,
    default: UserRole.REQUESTER
  })
  role!: UserRole;

  @Column({
    type: "boolean",
    default: true
  })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}