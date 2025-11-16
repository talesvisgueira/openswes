import { Column } from '@nestjs/typeorm';
import { IsNotEmpty, IsString, IsInt, IsPositive } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class ProcessoDto {
    @IsString()
    @IsNotEmpty({ message: 'Field name must be added' })
    @ApiProperty()
    readonly id: number;

    @ApiProperty()
    @Column( {name: 'idEmpresa', length: 15,nullable: false})
    readonly idEmpresa: string;

    @ApiProperty()
    @Column({ name: 'numero', length: 10, nullable: false })
    readonly numero: string;

    @ApiProperty()
    @Column({ name: 'nome', length: 70, nullable: false })
    readonly nome: string;

    @ApiProperty()
    @Column({ name: 'descricao', length: 180, nullable: false })
    readonly descricao: string;
  }