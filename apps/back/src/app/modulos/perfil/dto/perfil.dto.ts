import { PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, IsPositive } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PerfilInicialDto } from './perfilInicial.dto';
import { Column } from 'typeorm';

export class PerfilDto extends PartialType(PerfilInicialDto) {
    @ApiProperty()
    @Column( {name: 'ativo',  nullable: false})
    readonly ativo: boolean;

}
