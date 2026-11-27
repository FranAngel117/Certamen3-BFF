
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

import { AtencionApiDto } from './dto/atencion-api.dto.js';
import { AtencionDto } from './dto/atencion.dto.js';
import { AtencionesMapper } from './atenciones.mapper.js';

@Injectable()
export class AtencionesService {
  constructor(private readonly httpService: HttpService) {}

  async findAll(): Promise<AtencionDto[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionApiDto[]>('/api/atenciones'),
      );

      return response.data.map((atencion) =>
        AtencionesMapper.toDto(atencion),
      );
    } catch {
      throw new InternalServerErrorException(
        'No fue posible obtener las atenciones',
      );
    }
  }

  async findOne(id: string): Promise<AtencionDto> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionApiDto>(
          `/api/atenciones/${encodeURIComponent(id)}`,
        ),
      );

      return AtencionesMapper.toDto(response.data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new NotFoundException('Atención no encontrada');
      }

      throw new InternalServerErrorException(
        'No fue posible obtener la atención',
      );
    }
  }
}
