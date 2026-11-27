
import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AtencionesController } from './atenciones.controller.js';
import { AtencionesService } from './atenciones.service.js';

@Module({
  imports: [
    HttpModule.register({
      baseURL: 'http://localhost:3001',
      timeout: 5000,
    }),
  ],
  controllers: [AtencionesController],
  providers: [AtencionesService],
})
export class AtencionesModule {}
