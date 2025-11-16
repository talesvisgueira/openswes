import { ApiProperty } from "@nestjs/swagger";
import { Column } from "typeorm";

export class UnidadeInicialDto {

    @ApiProperty()
    @Column( {name: 'idProcesso',nullable: false})
    readonly idProcesso: number;


    @ApiProperty()
    @Column( {name: 'sigla', length: 30,nullable: false})
    readonly sigla: string;

    @ApiProperty()
    @Column( {name: 'nome', length: 100,nullable: false})
    readonly nome: string;

    @ApiProperty()
    @Column( {name: 'svgLocalidade', length: 100,nullable: false})
    readonly svgLocalidade: string;

}
