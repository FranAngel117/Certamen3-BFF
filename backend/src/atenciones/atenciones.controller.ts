
import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesService } from './atenciones.service.js';

@Controller('api/atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
  ) {}

  @Get()
  findAll() {
    return this.atencionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.atencionesService.findOne(id);
  }
}
