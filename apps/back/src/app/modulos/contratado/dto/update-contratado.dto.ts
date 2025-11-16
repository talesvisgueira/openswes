import { PartialType } from '@nestjs/swagger';
import { CreateContratadoDto } from './create-contratado.dto';

export class UpdateContratadoDto extends PartialType(CreateContratadoDto) {}
