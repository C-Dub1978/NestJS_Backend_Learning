import { NestFactory } from '@nestjs/core';
import { MessagesModule } from './messages.module.js';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe.js';

async function bootstrap() {
  const app = await NestFactory.create(MessagesModule);
  // Ok here is a big deal. We want to use the ValidatioPipe on ALL routes, so we call it on the app right here.
  //   We COULD also use it scoped very specifically to a singlt route, or to an entire controller, or a module, etc...
  //   For this instance, well add it directly to the entire application.
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
