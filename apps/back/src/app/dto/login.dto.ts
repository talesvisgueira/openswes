import { Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, IsPositive } from '@nestjs/class-validator';

export class LoginDto {
  @ApiProperty()
  @Column( {name: 'username', length: 15,nullable: false})
  readonly username: string;

  @ApiProperty()
  @Column( {name: 'password', length: 15,nullable: false})
  readonly password: string;
}