import {AppDataSource} from "../../database/data-source.js";
import {User} from "../../database/entities/user.entity.js";
import {In, type Repository} from "typeorm";

export class UserRepository  {

    private get repository(): Repository<User> {
        return AppDataSource.getRepository(User);
    }
    async findByAuth0Id(id: string): Promise<User | null> {
        return this.repository.findOne({
            where: {auth0Id: id}
        });
    }
    async findByAuth0Ids(auth0Ids: string[]): Promise<User[]> {
        return this.repository.findBy({auth0Id: In(auth0Ids)});
    }
    async Save(user: User): Promise<User> {
        return this.repository.save(user);
    }
}