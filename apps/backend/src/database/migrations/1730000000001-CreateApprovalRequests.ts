import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex
} from "typeorm";

export class CreateApprovalRequests1730000000001
  implements MigrationInterface {

  public async up(
    queryRunner: QueryRunner
  ): Promise<void> {

    await queryRunner.createTable(
      new Table({
        name: "approval_requests",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true
          },
          {
            name: "title",
            type: "varchar",
            length: "200"
          },
          {
            name: "description",
            type: "text"
          },
          {
            name: "status",
            type: "varchar",
            length: "30",
            default: "'DRAFT'"
          },
          {
            name: "requesterId",
            type: "uuid"
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP"
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP"
          }
        ]
      }),
      true
    );

    await queryRunner.createIndex(
      "approval_requests",
      new TableIndex({
        name: "IDX_APPROVAL_REQUEST_REQUESTER",
        columnNames: ["requesterId"]
      })
    );

    await queryRunner.createForeignKey(
      "approval_requests",
      new TableForeignKey({
        columnNames: ["requesterId"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "RESTRICT"
      })
    );
  }

  public async down(
    queryRunner: QueryRunner
  ): Promise<void> {
    await queryRunner.dropTable("approval_requests");
  }
}