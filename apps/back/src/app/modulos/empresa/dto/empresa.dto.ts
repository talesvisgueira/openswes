import { Column } from 'typeorm';
import { IsNotEmpty, IsString, IsInt, IsPositive } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class EmpresaDto {
    @IsString()
    @IsNotEmpty({ message: 'Campo CPF não pode ser nulo' })
    @ApiProperty()
    @Column({ name: 'id', length: 15, nullable: false })
    readonly id: string;

    @ApiProperty()
    @Column({ name: 'nome', length: 100, nullable: false })
    readonly nome: string;

    @ApiProperty()
    @Column({ name: 'responsavel', length: 80, nullable: false })
    readonly representante: string;

    @ApiProperty()
    @Column({ name: 'telefone', length: 14, nullable: false })
    readonly telefone: string;

    @ApiProperty()
    @Column({ name: 'email', length: 100, nullable: false })
    readonly email: string;

    @ApiProperty()
    @Column({ name: 'logradouro', length: 120, nullable: false })
    readonly logradouro: string;

    @ApiProperty()
    @Column({ name: 'complemento', length: 60, nullable: false })
    readonly complemento: string;

    @ApiProperty()
    @Column({ name: 'bairro', length: 80, nullable: false })
    readonly bairro: string;

    @ApiProperty()
    @Column({ name: 'localidade', length: 100, nullable: false })
    readonly localidade: string;

    @ApiProperty()
    @Column({ name: 'uf', length: 2, nullable: false })
    readonly uf: string;

    @ApiProperty()
    @Column({ name: 'cep', length: 8, nullable: false })
    readonly cep: string;
    

  }