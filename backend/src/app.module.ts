
import { Module } from '@nestjs/common';
import { AtencionesModule } from './atenciones/atenciones.module.js';

@Module({
  imports: [AtencionesModule],
})
export class AppModule {}
