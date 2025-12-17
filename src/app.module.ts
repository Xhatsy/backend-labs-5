import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './categories/category.entity';
import { Product } from './products/product.entity';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';

import {
  KeycloakConnectModule,
  AuthGuard,
  RoleGuard,
  ResourceGuard,
} from 'nest-keycloak-connect';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    
    KeycloakConnectModule.register({
      authServerUrl: 'http://localhost:8080',
      realm: 'Getalo', 
      clientId: 'public-client', // clientId
      secret: 'wP75L3lY6wIk5khxv3j8mzCQMVQKHihf', 
      logLevels: ['verbose'],
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'nestuser',
      password: process.env.DB_PASSWORD || 'nestpassword',
      database: process.env.DB_NAME || 'nestdb',
      autoLoadEntities: true,
      synchronize: true, 
    }),

    CategoriesModule,
    ProductsModule,
  ],
  providers: [
    
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ResourceGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
})
export class AppModule {}
