import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Sert les fichiers statiques (images)
  app.useStaticAssets(join(process.cwd(), 'public'), {
    prefix: '/image',
  });

  // CORS pour ton frontend
  app.enableCors({
    origin: 'http://localhost:3000', // frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  await app.listen(5000);
  console.log(' Backend running on http://localhost:5000');
}
bootstrap();





















//import { NestFactory } from '@nestjs/core';
//import { AppModule } from './app.module';
//import { join } from 'path';
//import { NestExpressApplication } from '@nestjs/platform-express';

//async function bootstrap() {
//  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Servir les images depuis le dossier public
 // app.useStaticAssets(join(__dirname, '..', 'public')); // dossier public avec images

  // Configuration CORS
//  app.enableCors({
//    origin: 'http://localhost:3000',
//    credentials: true,
//    allowedHeaders: ['Content-Type', 'Authorization'],
//    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
//  });

//  await app.listen(process.env.PORT ?? 5000, '0.0.0.0');
//  console.log(`Server ready on http://localhost:${process.env.PORT ?? 5000}`);
//}
//bootstrap();



