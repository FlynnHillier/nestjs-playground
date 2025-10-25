import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const openApi = new DocumentBuilder()
    .setTitle('NestJS Playground API')
    .setDescription('API documentation for the NestJS Playground')
    .setVersion('1.0')
    .build();

  SwaggerModule.setup('api', app, () =>
    SwaggerModule.createDocument(app, openApi),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove unrecognized fields
      forbidNonWhitelisted: true, // throw if unknown fields are sent
      transform: true, // auto-transform input to DTO types
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
