import { ApiProperty } from "@nestjs/swagger";
import { Column } from "typeorm";

export enum NotificationEnum {
    CADASTRO,
    ALTERACAO,
    ATIVAÇÃO,
    DESATIVAÇÃO,
    EXCLUSAO
}

export class NotificationDto {

    constructor(id: string, system: string,type: NotificationEnum, email: string, msg: string) {
        this.id = id;
        this.system = system;
        this.type = type;
        this.email = email;
        this.message = msg;
    }

    @ApiProperty()
    @Column( {name: 'id', length: 80,nullable: true})
    readonly id: string;

    @ApiProperty()
    @Column( {name: 'system', length: 80,nullable: true})
    readonly system: string;

    @ApiProperty()
    @Column( {name: 'type', length: 80,nullable: true})
    readonly type: NotificationEnum;

    @ApiProperty()
    @Column( {name: 'email', length: 80,nullable: true})
    readonly email: string;

    @ApiProperty()
    @Column( {name: 'message', length: 300,nullable: true})
    readonly message: string;
}