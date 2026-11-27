
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permitir solicitudes desde el frontend
  app.enableCors();

  // Iniciar el BFF en el puerto 3000
  await app.listen(process.env.PORT ?? 3000);

  console.log('BFF iniciado en http://localhost:3000');
}

bootstrap();
