import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true // This will strip out any erroneous/extra properties that are sent in a payload body, its a small security measure
  }));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
