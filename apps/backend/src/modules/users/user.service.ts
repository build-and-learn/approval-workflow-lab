import { randomUUID } from "node:crypto";

import {
  User,
  UserRole
} from "../../database/entities/user.entity.js";

import { UserRepository } from "./user.repository.js";

export class UserService {

  constructor(
    private readonly userRepository =
      new UserRepository()
  ) {}

  async findOrCreate(
    auth0Id: string
  ): Promise<User> {

    const existingUser =
      await this.userRepository.findByAuth0Id(auth0Id);

    if (existingUser) {
      return existingUser;
    }

    const user = new User();

    user.id = randomUUID();
    user.auth0Id = auth0Id;
    user.email = null;
    user.displayName = null;
    user.role = UserRole.REQUESTER;
    user.isActive = true;

    return this.userRepository.Save(user);
  }
}