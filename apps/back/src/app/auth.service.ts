import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async create(id: number, username: string, nome: string, perfil: string, host_ip?: string) {
    // return this.jwtService.sign({ id:id, nome:"TALES A B VISGUEIRA" });
    console.log("Creating token:", process.env.JWT_SECRET);
    return await this.jwtService.signAsync({ sub: id, username: username, nome: nome, perfil: perfil, hostIP:host_ip },{
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.EXPIRES  || '1h',
      });
  }

  async check(token: string,hostIp:string): Promise<boolean> {
    try {
      var hash: string = token.replace('Bearer ', '');
      // console.log("Checking token:",  this.jwtService.decode(hash) );
      const decoded = this.jwtService.decode(hash) as { [key: string]: any };
      if (decoded['hostIP'] !== hostIp) {
        console.log("Host IP inválido:", decoded['hostIP'], hostIp);
        return false;
      }
      this.jwtService.verify( hash, {secret: process.env.JWT_SECRET,});
      return true;
    } catch (err) {
      return false;
    }
  }
}
