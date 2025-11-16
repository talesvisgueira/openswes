import { Column } from 'typeorm';
import { IsNotEmpty, IsString, IsInt, IsPositive } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PerfilInicialDto {

    @ApiProperty()
    @Column( {name: 'sigla', length: 30,nullable: false})
    readonly sigla: string;

    @ApiProperty()
    @Column( {name: 'nome', length: 100,nullable: false})
    readonly nome: string;

}
