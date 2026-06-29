/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
  import { PRODUCTS_PACKAGE_NAME } from './../../../types/proto/products'
  import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';





async function bootstrap() {
  //Activar la comunicacion via GRPC usando el "createMicroservice"
  //Vamos a crear el nuevo MicroserviceOptions y vamos a pasarle argumentos
  //AppModule: Quien permite la conmunicación 
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule,{
    //Primero definimos la capa de transporte
    transport:Transport.GRPC,
    //agregamos opciones a esa capa de transporte
    options:{
      //El package que vamos a estar usando es en proto/products.proto pero trabaja con los types y dentro de product.ts esta PRODUCTS_PACKAGE_NAME
      package: PRODUCTS_PACKAGE_NAME,
      //vamos a realizar un join y unificar rutas en una sola
      protoPath: join(__dirname, 'proto/productos.proto'),

    }
  });
  await app.listen(); //Esta linea se agrega en lugar de lo que esta comentado abajo
  // const port = process.env.PORT || 3000;
  // await app.listen(port);
  Logger.log(
    `🚀 Application is running on gRPC channel`,
  );
}

bootstrap();
