import { Controller, Get, Post, Req } from '@nestjs/common';
import { Roles, Unprotected, RoleMatchingMode } from 'nest-keycloak-connect';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';

@ApiTags('products')
@ApiBearerAuth('access-token')
@Controller()
export class AppController {
  @Get('/public')
  @Unprotected()
  getPublic() {
    return 'Це публічний ендпоінт';
  }

  @Get('/products')
  @Roles({ roles: ['ProductsApiViewer'] })
  getProducts(@Req() req: any) {
  console.log(' Авторизований користувач:', req.user);
  return 'Це захищений ендпоінт для перегляду продуктів';
  }


  @Post('/products')
  @Roles({ roles: ['ProductsApiWriter'] })
  createProduct(@Req() req: Request) {
    console.log(' Авторизований користувач (POST):', req.user);
    return 'Це захищений ендпоінт для створення продуктів';
  }

  @Get('/all')
  @Roles({
    roles: ['ProductsApiViewer', 'ProductsApiWriter'],
    mode: RoleMatchingMode.ANY,
  })
  getAll(@Req() req: Request) {
    console.log(' Ролі користувача:', req.user?.realm_access?.roles);
    return 'Це ендпоінт для всіх, хто має хоча б одну роль (Viewer або Writer)';
  }
}
