import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateDatabase1717364358545 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable( new Table ({
            name: 'teste',
            columns: [
                {
                    name: 'id',
                    type: 'number',
                    isPrimary: true,
                },
                {
                    name: 'name',
                    type: 'varchar',
                },
                {
                    name: 'descricao',
                    type: 'varchar',
                }
            ],
     }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("teste")
    }

}
