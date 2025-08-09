import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { Request, Response, NextFunction } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const frontendUrl = process.env.FRONTEND_URL;

  if (!frontendUrl) {
    process.exit(1);
  }
  app.enableCors({
    origin: frontendUrl,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;

    if (!origin) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'Requests without origin are not allowed',
      });
    }

    if (origin !== frontendUrl) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'Origin not authorized',
      });
    }
    next();
  });

  const config = new DocumentBuilder()
    .setTitle('FUSA API')
    .setDescription('API Documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  app.use('/openapi.json', (req: Request, res: Response) => {
    res.json(document);
  });

  app.use(
    '/api-docs',
    apiReference({
      theme: 'purple',
      spec: {
        url: '/openapi.json',
      },
    }),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3333);
}
void bootstrap();
