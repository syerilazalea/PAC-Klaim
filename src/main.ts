import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';
import { join } from 'path';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ====== CORS ======
  app.enableCors({
    origin: '*', // bisa diganti dengan domain frontend kalau mau lebih aman
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // ====== Tangani preflight request manual ======
  app.use((req, res, next) => {
    if (req.method === 'OPTIONS') {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization');
      return res.sendStatus(200);
    }
    next();
  });

  // ====== Global API prefix ======
  app.setGlobalPrefix('api'); // semua route sekarang diawali /api

  // ====== Static files ======
  app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

  // ====== Swagger ======
  const config = new DocumentBuilder()
    .setTitle('Klaimku API')
    .setDescription('API documentation for Klaimku backend')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  // ====== Listen ======
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`Backend running on port ${port}`);
}

bootstrap();
