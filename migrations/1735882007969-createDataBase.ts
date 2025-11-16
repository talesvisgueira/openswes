import { IsNull, MigrationInterface, QueryRunner, Table } from "typeorm";
import { isPromise } from "util/types";

export class CreateDataBase1735882007969 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        queryRunner.createTable( new Table ({
            name: 'TB_ORGAO',
            columns: [ {
                name: 'id_orgao',
                type: 'numeric',
                isPrimary: true,
                isNullable: false
                },
                {
                    name: 'nome',
                    type: 'varchar(100',
                    isNullable: false
                },
                {
                    name: 'sigla',
                    type: 'varchar(20',
                    isNullable: true
                }
            ]
        }))
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
