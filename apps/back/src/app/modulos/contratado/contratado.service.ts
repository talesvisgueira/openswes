import { Injectable } from '@nestjs/common';
import { CreateContratadoDto } from './dto/create-contratado.dto';
import { UpdateContratadoDto } from './dto/update-contratado.dto';

@Injectable()
export class ContratadoService {
  create(createContratadoDto: CreateContratadoDto) {
    return 'This action adds a new contratado';
  }

  findAll() {
    return `This action returns all contratado`;
  }

  findOne(id: number) {
    return `This action returns a #${id} contratado`;
  }

  update(id: number, updateContratadoDto: UpdateContratadoDto) {
    return `This action updates a #${id} contratado`;
  }

  remove(id: number) {
    return `This action removes a #${id} contratado`;
  }
}
